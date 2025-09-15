import { Sequelize, DataTypes, Op } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize(process.env.MYSQL_URI, {
  dialect: "mysql",
  logging: false,
});

export const Customer = sequelize.define("Customer", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique: true },
  phone: DataTypes.STRING,
  spend: { type: DataTypes.FLOAT, defaultValue: 0 },
  visits: { type: DataTypes.INTEGER, defaultValue: 0 },
  lastOrderAt: DataTypes.DATE,
}, { timestamps: true });

export const Order = sequelize.define("Order", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  orderId: { type: DataTypes.STRING, unique: true },
  customerEmail: DataTypes.STRING,
  amount: DataTypes.FLOAT,
  createdAt: { type: DataTypes.DATE, defaultValue: Sequelize.NOW },
}, { timestamps: false });

export const Campaign = sequelize.define("Campaign", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  createdBy: { type: DataTypes.STRING, allowNull: false },
  rules: { type: DataTypes.JSON },
  messageTemplate: DataTypes.TEXT,
  audienceSize: DataTypes.INTEGER,
}, { timestamps: true });

export const CommunicationLog = sequelize.define("CommunicationLog", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  campaignId: { type: DataTypes.INTEGER, allowNull: false },
  customerId: { type: DataTypes.INTEGER },
  customerEmail: DataTypes.STRING,
  message: DataTypes.TEXT,
  vendorMsgId: DataTypes.STRING,
  status: { type: DataTypes.ENUM("PENDING", "SENT", "FAILED"), defaultValue: "PENDING" },
}, { timestamps: true });

CommunicationLog.belongsTo(Customer, { foreignKey: "customerId" });
CommunicationLog.belongsTo(Campaign, { foreignKey: "campaignId" });
Customer.hasMany(CommunicationLog, { foreignKey: "customerId" });
Campaign.hasMany(CommunicationLog, { foreignKey: "campaignId" });

export async function initDB() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log(" MySQL connected ");
  } catch (err) {
    console.error(" DB connection failed:", err.message);
    process.exit(1);
  }
}

export { sequelize, Op };
