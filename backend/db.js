import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "sqlchivicks",
  database: "acme",
});

async function initialisePool() {
  let connection;

  try {
    connection = await pool.getConnection();
    console.log("\x1b[32mConnected to the database\x1b[0m");
    const [test] = await connection.query("SELECT 1");
    if (test) console.log("Poll test query successful");
  } catch (error) {
    console.error("Error initializing database pool:", error);
    throw error;
  } finally {
    if (connection) connection.release();
  }
}

async function dbMiddleware(req, res, next) {
  try {
    req.db = await pool.getConnection();
  } catch (error) {
    console.error(error);
    res.status(500).send("Error connecting to the database");
  }

  next();
}

function releasePool(req, res, next) {
  if (req.db) {
    req.db.release();
  }

  next();
}

async function endPool() {
  try {
    await pool.end();
    console.log("The database connection has been closed.");
  } catch (error) {
    console.error("Error closing the database connection:", error);
  }
}

export { dbMiddleware, releasePool, endPool, initialisePool };
