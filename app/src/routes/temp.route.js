import express from "express";
import { sendMailQueue } from "../services/kafka.service.js";

const tempRoute = express.Router();

tempRoute.get("/send-mail", async (req, res) => {
  await sendMailQueue({
    email: "subhankar0810@yopmail.com",
    subject: "Hello subu this is testing",
    text: "testing the scenarios",
  });
  return res.status(200).json({ message: "data send success" });
});

export default tempRoute;
