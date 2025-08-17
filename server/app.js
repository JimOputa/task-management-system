import express from "express";
import cors from "cors";
import "dotenv/config";
import mongoose from "mongoose";
import apiRouter from "./routes/api.js";

const app = express();
const port = process.env.PORT;

app.use(cors());

async function main() {
  try {
    await mongoose.connect(process.env.DB_URI);

    app.listen(port, () => {
      console.log(`App is running on port ${port}`);
    });

    app.use("/api/v1", apiRouter);
  } catch (err) {
    console.log("DB connection failed:", err.message);
    process.exit(1);
  }
}

main().catch((err) => console.log(err));
