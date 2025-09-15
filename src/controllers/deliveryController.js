import { CommunicationLog } from "../models/index.js";

export async function receiveDeliveryReceipt(req, res) {
  try {
    const { commLogId, vendorMsgId, status } = req.body;

    if (!commLogId || !status) {
      return res.status(400).json({ error: "commLogId and status are required" });
    }

    await CommunicationLog.update(
      { status, vendorMsgId },
      { where: { id: commLogId } }
    );

    res.json({ message: "Delivery receipt processed" });
  } catch (err) {
    console.error("ReceiveDeliveryReceipt error:", err);
    res.status(500).json({ error: err.message });
  }
}
