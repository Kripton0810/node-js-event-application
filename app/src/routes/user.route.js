import express from "express";
import { createUser, meDetails } from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const userRoute = express.Router();

userRoute.post("/create", createUser);
userRoute.get("/me", authMiddleware, meDetails);

export default userRoute;
