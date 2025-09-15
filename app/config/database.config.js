import { DataTypes, Sequelize } from "sequelize";
import dotenv from "dotenv";
import userModel from "../models/user.model.js";
import accountModel from "../models/account.model.js";
import { Model } from "sequelize";

dotenv.config();

let db = {};

const sequlize = new Sequelize({
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  dialect: process.env.DB_CONNECTION,
  //   logging: false,
});

try {
  await sequlize.authenticate();
  console.log("Connection has been established successfully.");
} catch (error) {
  console.error("Unable to connect to the database:", error);
}

sequlize.sync({ alter: true });
db.sequlize = sequlize;
db.user = userModel(sequlize, DataTypes, Model);
db.account = accountModel(sequlize, DataTypes);
db.account.belongsTo(db.user, { foreignKey: "user_id" });
db.user.hasOne(db.account, { foreignKey: "user_id" });

export default db;
