import kafka from "./admin.js";

export const producer = kafka.producer()

export async function connectProducer() {
    await producer.connect();
    console.log("Kafka Producer connected");
}

export async function sendMessage(topic, message) {
    await producer.send({
      topic,
      messages: [{ value: JSON.stringify(message) }],
    });
  }

await producer.disconnect()