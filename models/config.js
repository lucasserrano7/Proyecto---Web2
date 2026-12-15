import "dotenv/config";
import { Sequelize } from "sequelize";
import pg from "pg";

const { DATABASE_URL, DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_SSL } = process.env;

const opciones = {
  dialect: "postgres",
  logging: false,
  dialectOptions:
    DB_SSL === "true" || DATABASE_URL
      ? { ssl: { require: true, rejectUnauthorized: false } }
      : {},
      
};

const sequelize = DATABASE_URL
  ? new Sequelize(DATABASE_URL, opciones)
  : new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
      ...opciones,
      host: DB_HOST || "localhost",
      port: DB_PORT || 5432,
      dialectModule: pg,
    });

try {
  await sequelize.authenticate();
  console.log("Connection has been established successfully.");
} catch (error) {
  console.error("Unable to connect to the database:", error);
}

export default sequelize;