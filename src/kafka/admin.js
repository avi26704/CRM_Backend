import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: 'xeno-crm',
  brokers: [process.env.KAFKA_BROKER],
  ssl: true,
  sasl: {
    mechanism: 'plain',
    username: process.env.KAFKA_API_KEY,
    password: process.env.KAFKA_API_SECRET,
  },
})

export default kafka;