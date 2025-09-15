import { sendMessage } from "../kafka/producer.js";

export async function addCustomer(req, res) {
  try {
    const customer = req.body;

    if (!customer.email) {
      return res.status(400).json({ error: "Customer email is required" });
    }

    await sendMessage("customers", customer);

    res.status(202).json({ message: "Customer accepted", data: customer });
  } catch (err) {
    console.error("addCustomer error:", err);
    res.status(500).json({ error: err.message });
  }
}

export async function addOrder(req, res) {
  try {
    const order = req.body;
    
    if (!order.orderId || !order.customerEmail) {
      return res.status(400).json({ error: "orderId and customerEmail are required" });
    }
    await sendMessage("orders", order);

    res.status(202).json({ message: "Order accepted", data: order });
  } catch (err) {
    console.error("addOrder error:", err);
    res.status(500).json({ error: err.message });
  }
}
