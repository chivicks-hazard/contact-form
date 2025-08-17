import express from "express";
import { dbMiddleware, initialisePool, releasePool } from "./db.js";
import cors from "cors";
import routes from "./routes.js";
// import chalk from "node:chalk";

const app = express();
const port = 3001;

// startDBConnection
await initialisePool().catch((error) => {
  console.log(error);
  process.exit(1);
});

// logger middleware
const logger = (req, res, next) => {
  const methodColors = {
    GET: "\x1b[32m",
    POST: "\x1b[34m",
    PUT: "\x1b[33m",
    DELETE: "\x1b[31m",
  };

  const color = methodColors[req.method] || "\x1b[37m";
  console.log(
    `${color}${req.method} ${req.protocol}://${req.get("host")}${
      req.originalUrl
    }\x1b[0m`
  );
  next();
};

// For recieving data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(dbMiddleware); // Database
app.use(logger); // Logging
app.use(cors()); // CORS Handling
app.use(routes); // API Routes

//Routes
// Home
app.get("/api/main", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`Running at port ${port}`);
});

process.on("SIGINT", () => {
  releasePool();
  endPool();
  process.exit(0);
});

process.on("SIGTERM", () => {
  releasePool();
  endPool();
  process.exit(0);
});
