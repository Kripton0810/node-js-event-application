import dotenv from "dotenv";
import bcrypt from "bcrypt";

dotenv.config();

const SALT_ROUND = 10;
const passwordEncrypt = async (pwd) => {
  try {
    const hash = await bcrypt.hash(pwd, SALT_ROUND);
    console.log("Hashed pwd is: ", hash);
    return hash;
  } catch (error) {
    console.log("Got some Error: ", error);
    throw error;
  }
};

const passwordVerify = async (pwd, hashPwd) => {
  try {
    console.log(
      "hello reached to verify pwd is ",
      pwd,
      " hashed pwd is ",
      hashPwd
    );
    const verify = await bcrypt.compare(pwd, hashPwd);
    console.log("Verification status: ", verify);
    return verify;
  } catch (error) {
    console.log("Error occurred");
    throw error;
  }
};

export { passwordEncrypt, passwordVerify };
