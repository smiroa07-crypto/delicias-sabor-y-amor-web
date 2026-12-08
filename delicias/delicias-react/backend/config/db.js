
require("dotenv").config();

const mysql = require("mysql2");

// Verificar las variables necesarias.
const requiredVariables = [
  "DB_HOST",
  "DB_USER",
  "DB_PASSWORD",
  "DB_NAME",
  "DB_PORT"
];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(
      `Falta configurar ${variable} en el archivo .env`
    );
  }
}

// Crear el pool de conexiones.
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),

  ssl: process.env.DB_SSL === "true"
    ? { minVersion: "TLSv1.2" }
    : undefined,

  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  connectTimeout: 10000
});

// Comprobar la conexión.
db.getConnection((error, connection) => {
  if (error) {
    console.error(
      "Error al conectar con TiDB:",
      error.message
    );
    return;
  }

  console.log(
    "Conexión con TiDB establecida correctamente."
  );

  connection.release();
});

module.exports = db;
