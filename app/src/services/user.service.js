import { passwordEncrypt } from "../../utils/passwordEnrypt.js";
import db from "../../config/database.config.js";
import { sendMailQueue } from "./kafka.service.js";
const createUserService = async (name, email, password) => {
  const trx = await db.sequlize.transaction();
  try {
    const userModel = db.user;
    const oldUserExist = await db.user.findOne({
      where: {
        email: email,
      },
    });
    if (oldUserExist) {
      throw new Error("email already used");
    }
    const hashPwd = await passwordEncrypt(password);
    console.log(hashPwd);

    const user = await userModel.create(
      {
        email: email,
        password: hashPwd,
      },
      {
        trx,
      }
    );
    const accountModel = db.account;
    const account = await accountModel.create(
      {
        name: name,
        user_id: user.id,
      },
      { trx }
    );
    await trx.commit();
    await sendMailQueue({
      email,
      subject: "Thanks for Register",
      text: "Verify your self dear Thanks",
    });

    return { user, account };
  } catch (error) {
    await trx.rollback();
    throw error;
  }
};

const getUserDetails = async (userId) => {
  const user = await db.user.findByPk(userId, {
    include: [
      {
        model: db.account,
        attributes: ["id", "name"],
      },
    ],
  });
  return user;
};

export { createUserService, getUserDetails };
