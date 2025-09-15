// mailer/worker.js
const { Kafka } = require("kafkajs");
const { sendMail } = require("./services/mailerService");

const kafka = new Kafka({
  clientId: "mailer-worker",
  brokers: [process.env.KAFKA_BROKER || "kafka:9092"],
});

const consumer = kafka.consumer({ groupId: "mailers" });

const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: "mail_queue", fromBeginning: false });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const mailData = JSON.parse(message.value.toString());
      console.log("Got data from kafka: ", mailData);
      try {
        await sendMail(mailData.email, mailData.subject, mailData.text, "");
        console.log("Mail sent to:", mailData.to);
      } catch (err) {
        console.error("Mail failed:", err.message);
      }
    },
  });
};

run().catch(console.error);
