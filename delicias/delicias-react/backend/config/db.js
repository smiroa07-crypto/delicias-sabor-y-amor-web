
require("dotenv").config();

const mysql = require("mysql2");

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "delicias",
  port: Number(process.env.DB_PORT) || 3306,

  ssl: process.env.DB_SSL === "true"
    ? { minVersion: "TLSv1.2" }
    : undefined,

  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Comprobar la conexión con la base de datos.
db.getConnection((error, connection) => {
  if (error) {
    console.error(
      "Error al conectar con MySQL:",
      error.message
    );
    return;
  }

  console.log(
    "Conexión con MySQL establecida correctamente."
  );

  connection.release();
});

module.exports = db;
