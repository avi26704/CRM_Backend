import { Campaign, Customer, CommunicationLog } from "../models/index.js";

export async function getCampaignAnalytics(req, res) {
  try {
    const { id } = req.params;

    const campaign = await Campaign.findByPk(id, {
      include: [{ model: CommunicationLog, include: [Customer] }]
    });

    if (!campaign) {
      return res.status(404).json({ error: "Campaign not found" });
    }

    const logs = campaign.CommunicationLogs;

    const stats = {
      total: logs.length,
      sent: logs.filter(l => l.status === "SENT").length,
      failed: logs.filter(l => l.status === "FAILED").length,
      pending: logs.filter(l => l.status === "PENDING").length,
    };

    res.json({
      campaignId: campaign.id,
      campaignName: campaign.name,
      createdBy: campaign.createdBy,
      messageTemplate: campaign.messageTemplate,
      createdAt: campaign.createdAt,
      stats,
      customers: logs.map(l => ({
        customerId: l.Customer?.id,
        customerName: l.Customer?.name,
        email: l.Customer?.email,
        status: l.status,
        vendorMsgId: l.vendorMsgId,
      }))
    });
  } catch (err) {
    console.error("getCampaignAnalytics error:", err);
    res.status(500).json({ error: err.message });
  }
}
