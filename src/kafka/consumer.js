import kafka from "./admin.js";
import { Customer, Order } from "../models/index.js";

const consumer = kafka.consumer({ groupId: "crm-group" });

export async function startConsumers() {
  await consumer.connect();

  await consumer.subscribe({ topic: "customers", fromBeginning: false });
  await consumer.subscribe({ topic: "orders", fromBeginning: false });
  await consumer.subscribe({ topic: "campaign_send", fromBeginning: false });

  const deliveryApiUrl = process.env.DELIVERY_API_URL;

  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      const data = JSON.parse(message.value.toString());

      if (topic === "customers") {
        await Customer.upsert(data);
      }

      if (topic === "orders") {
        await Order.upsert(data);
        await Customer.increment(
          { visits: 1, spend: data.amount },
          { where: { email: data.customerEmail } }
        );
        await Customer.update(
          { lastOrderAt: data.createdAt },
          { where: { email: data.customerEmail } }
        );
      }

      if (topic === "campaign_send") {
        const success = Math.random() < 0.9;
        const vendorMsgId =
          "v_" + Date.now() + "_" + Math.floor(Math.random() * 10000);

        try {
          const response = await fetch(deliveryApiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              commLogId: data.commLogId,
              vendorMsgId,
              status: success ? "SENT" : "FAILED",
            }),
          });

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          console.log(
            `Delivery receipt sent for commLogId=${data.commLogId} (${success ? "SENT" : "FAILED"})`
          );
        } catch (err) {
          console.error("Failed to call Delivery Receipt API:", err.message);
        }
      }
    },
  });

  console.log("Kafka Consumers started");
}
