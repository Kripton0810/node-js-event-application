// app/services/kafkaService.js
import { Kafka } from "kafkajs";
import dotenv from "dotenv";

dotenv.config();

const kafka = new Kafka({
  clientId: "app-producer",
  brokers: [process.env.KAFKA_BROKER || "kafka:9092"],
});

const producer = kafka.producer();

const sendMailQueue = async (mailData) => {
  await producer.connect();
  await producer.send({
    topic: "mail_queue",
    messages: [{ value: JSON.stringify(mailData) }],
  });
  await producer.disconnect();
};

export { sendMailQueue };
