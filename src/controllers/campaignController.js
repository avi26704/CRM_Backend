import { Campaign, CommunicationLog, Customer } from "../models/index.js";
import { ruleToSequelizeWhere } from "../utils/ruletoSequelize.js";
import { sendMessage } from "../kafka/producer.js";

export async function createCampaign(req, res) {
  try {
    const { name, rules, messageTemplate, createdBy } = req.body;

    if (!name || !rules || !messageTemplate || !createdBy) {
      return res
        .status(400)
        .json({ error: "Missing fields (name, rules, messageTemplate, createdBy required)" });
    }

      let whereCondition = {};
  
      if (rules.length > 0) {
        whereCondition = ruleToSequelizeWhere({
          operator: "AND",
          conditions: rules.map((r) => ({
            field: r.field,
            op: mapOperator(r.operator),
            value: r.value,
          })),
        });
      }

      const audience = await Customer.findAll({ where: whereCondition });

    const campaign = await Campaign.create({
      name,
      createdBy,
      rules,
      messageTemplate,
      audienceSize: audience.length,
    });

    const logs = audience.map((c) => ({
      campaignId: campaign.id,
      customerId: c.id,
      customerEmail: c.email,
      message: messageTemplate.replace("{{name}}", c.name || ""),
      status: "PENDING",
    }));

    const createdLogs = await CommunicationLog.bulkCreate(logs, {
      returning: true,
    });

    for (const l of createdLogs) {
      await sendMessage("campaign_send", {
        commLogId: l.id,
        campaignId: l.campaignId,
        customerEmail: l.customerEmail,
        message: l.message,
      });
    }

    res
      .status(201)
      .json({ campaignId: campaign.id, audienceSize: audience.length });
  } catch (err) {
    console.error("Create Campaign error:", err);
    res.status(500).json({ error: err.message });
  }
}

export async function getCampaignById(req, res) {
  try {
    const { id } = req.params;

    const campaign = await Campaign.findByPk(id, {
      include: [{ model: CommunicationLog }],
    });

    if (!campaign) {
      return res.status(404).json({ error: "Campaign not found" });
    }

    const sent = campaign.CommunicationLogs.filter((l) => l.status === "SENT").length;
    const failed = campaign.CommunicationLogs.filter((l) => l.status === "FAILED").length;
    const pending = campaign.CommunicationLogs.filter((l) => l.status === "PENDING").length;

    res.json({
      id: campaign.id,
      name: campaign.name,
      createdBy: campaign.createdBy,
      rules: campaign.rules,
      audienceSize: campaign.CommunicationLogs.length,
      sent,
      failed,
      pending,
      createdAt: campaign.createdAt,
    });
  } catch (err) {
    console.error("getCampaignById error:", err);
    res.status(500).json({ error: err.message });
  }
}

export async function listCampaigns(req, res) {
  console.log("request received");
  try {
    const { createdBy } = req.query;

    if (!createdBy) {
      return res.status(400).json({ error: "createdBy query param is required" });
    }

    console.log("Fetching campaigns for createdBy:", createdBy);
    const camp = await Campaign.findAll({
      where: { createdBy },
      include: [{ model: CommunicationLog }],
      order: [["createdAt", "DESC"]],
    });

    const result = camp.map((c) => {
      const sent = c.CommunicationLogs.filter((l) => l.status === "SENT").length;
      const failed = c.CommunicationLogs.filter((l) => l.status === "FAILED").length;
      const pending = c.CommunicationLogs.filter((l) => l.status === "PENDING").length;

      return {
        id: c.id,
        name: c.name,
        audienceSize: c.CommunicationLogs.length,
        sent,
        failed,
        pending,
        createdAt: c.createdAt,
      };
    });

    res.json(result);
  } catch (err) {
    console.error("List Campaigns error:", err);
    res.status(500).json({ error: err.message });
  }
}

export async function previewCampaign(req, res) {
  try {
    const { rules } = req.body;

    if (!rules || !Array.isArray(rules)) {
      return res.status(400).json({ error: "Rules must be an array" });
    }

    let whereCondition = {};

    if (rules.length > 0) {
      whereCondition = ruleToSequelizeWhere({
        operator: "AND",
        conditions: rules.map((r) => ({
          field: r.field,
          op: mapOperator(r.operator),
          value: r.value,
        })),
      });
    }

    // Count customers matching rules (or all if rules empty)
    const audienceSize = await Customer.count({ where: whereCondition });

    res.json({ audienceSize });
  } catch (err) {
    console.error("previewCampaign error:", err);
    res.status(500).json({ error: err.message });
  }
}

function mapOperator(op) {
  switch (op) {
    case '>': return 'gt';
    case '>=': return 'gte';
    case '<': return 'lt';
    case '<=': return 'lte';
    case '=': return 'eq';
    case '!=': return 'neq';
    case 'in': return 'in';
    case 'nin': return 'nin';
    default: return 'eq';
  }
}


