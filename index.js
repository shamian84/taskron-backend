import express from "express";
import { mongoDb } from "./database/connectionDb.js";
import morgan from "morgan";
import authRoutes from "./routes/authRoute.js";
import dotenv from "dotenv";

const PORT = 5000;
const app = express();
dotenv.config();
mongoDb();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use("/api/auth", authRoutes);

app.get("/health", (req, res) => {
  res.send("Api is Running");
});

app.listen(PORT, () => {
  console.log("Using Express Server Is Running Hello '-'");
});
