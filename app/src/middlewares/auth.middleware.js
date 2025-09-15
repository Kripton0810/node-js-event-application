import jwt from "jsonwebtoken";
import db from "../../config/database.config.js";
import sendResponse from "../../utils/response.js";
import dotenv from "dotenv";
dotenv.config();

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return sendResponse(res, 401, "Bearer token missing", false, null);
    }
    const token = authHeader.split(" ")[1];

    //verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userModel = db.user;
    const user = await userModel.findByPk(decoded.id);
    if (!user) {
      return sendResponse(res, 401, "no user found", false, null);
    }
    req.user = user;
    next();
  } catch (err) {
    console.error("Auth error: ", err);
    return sendResponse(res, 401, "Invalid or expire token", false, null);
  }
};

export default authMiddleware;
