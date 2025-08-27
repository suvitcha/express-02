import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiRoutes from "./api/v1/notes.js";
import { connectMongo } from "./config/mongo.js";

dotenv.config();

const app = express();

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
  ],
};
app.use(cors(corsOptions));

app.use(express.json());

app.use("/", apiRoutes);

app.use((req, res, next) => {
  const error = new Error("not Found...");
  error.status = 404;
  next(error);
});

app.use((err, req, res, next) => {
  console.error(err.status);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = 3001;

(async () => {
  try {
    await connectMongo();
    app.listen(PORT, () => {
      console.log(`Server runing On port ${PORT} ✈`);
    });
  } catch (err) {
    console.error("X startup error");
    process.exit(1);
  }
})();
