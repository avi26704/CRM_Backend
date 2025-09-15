import { Op } from "../models/index.js";
import dotenv from "dotenv";
dotenv.config();

function opMapping(op) {
  switch ((op || "").toLowerCase()) {
    case "gt": return Op.gt;
    case "gte": return Op.gte;
    case "lt": return Op.lt;
    case "lte": return Op.lte;
    case "eq": return Op.eq;
    case "neq": return Op.ne;
    case "in": return Op.in;
    case "nin": return Op.notIn;
    case "exists": return "exists";
    default: return Op.eq;
  }
}

// Build a single condition
function buildCondition(cond) {
  if (!cond) return {}; 

  if (cond.operator && cond.conditions) return buildLogical(cond);

  const { field, op, value } = cond || {};

  if (!field) return {};

  const sqlOp = opMapping(op);

  if (sqlOp === "exists") {
    return value ? { [field]: { [Op.ne]: null } } : { [field]: null };
  }

  let v = value;
  if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v)) {
    v = new Date(v);
  }

  return { [field]: { [sqlOp]: v } };
}

function buildLogical(node) {
  if (!node || !node.operator || !Array.isArray(node.conditions)) return {};

  const operator = node.operator.toUpperCase();
  const parts = node.conditions.map(buildCondition).filter(Boolean); // filter out empty conditions

  if (!parts.length) return {};

  return operator === "AND" ? { [Op.and]: parts } : { [Op.or]: parts };
}

export function ruleToSequelizeWhere(rule) {
  if (!rule || !rule.operator || !Array.isArray(rule.conditions)) return {};
  return buildLogical(rule);
}
