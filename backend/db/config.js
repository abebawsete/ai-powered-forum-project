// import dotenv from "dotenv";
// dotenv.config();
// import mysql from "mysql2/promise";

// // Database connection pool
// export const db = mysql.createPool({
//   host: process.env.DB_HOST || "localhost",
//   user: process.env.DB_USER || "abebawsete",
//   password: process.env.DB_PASS || "123456",
//   database: process.env.DB_NAME || "evangadi-forum",
// });
import dotenv from "dotenv";
dotenv.config();
import mysql from "mysql2/promise";

const isLocalHost =
  !process.env.DB_HOST ||
  process.env.DB_HOST === "localhost" ||
  process.env.DB_HOST === "127.0.0.1";

export const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "abebawsete",
  password: process.env.DB_PASS || "123456",
  database: process.env.DB_NAME || "evangadi-forum",
  ssl: isLocalHost
    ? undefined
    : { minVersion: "TLSv1.2", rejectUnauthorized: true },
});


const ensureParams = (params) => {
  if (params === undefined || params === null) {
    throw new Error("SQL parameters are required");
  }
  const isArray = Array.isArray(params);
  const isObject = !isArray && typeof params === "object";
  if (!isArray && !isObject) {
    throw new Error("SQL parameters must be an array or object");
  }
};

export const safeExecute = async (sql, params) => {
  if (typeof sql !== "string" || sql.trim().length === 0) {
    throw new Error("SQL query must be a non-empty string");
  }
  ensureParams(params);
  const [result] = await db.execute(sql, params);
  return result;
};
