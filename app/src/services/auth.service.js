import db from "../../config/database.config.js";
import jwt from "jsonwebtoken";
import { passwordVerify } from "../../utils/passwordEnrypt.js";
import dotenv from "dotenv";

dotenv.config();
const userLoginService = async (email, password) => {
  const userModel = db.user;
  const user = await userModel.unscoped().findOne({
    where: {
      email: email,
    },
  });
  if (!user) {
    return {
      status: false,
      message: "user not valid",
    };
  }
  const trx = await db.sequlize.transaction();
  try {
    const verify = await passwordVerify(password, user.password);
    if (verify) {
      const tokenData = createAccessToken(user.id, user.email);
      return {
        status: true,
        message: "Login Success",
        data: tokenData,
      };
    } else {
      return {
        status: false,
        message: "Invalid password",
      };
    }
  } catch (error) {
    trx.rollback();
    throw error;
  }
};

const createAccessToken = (userId, email) => {
  const accessToken = jwt.sign(
    { id: userId, email: email },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );
  const refreshToken = jwt.sign(
    { id: userId, email: email },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );
  const decoded = jwt.decode(accessToken);
  return {
    accessToken: accessToken,
    refreshToken: refreshToken,
    expireAt: decoded.exp * 1000,
  };
};

export { userLoginService };
