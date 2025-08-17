import express from "express";
import Task from "../models/Task.js";
import filter from "./api-filters/filters.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const allTasks = await Task.find();
    res.json(allTasks);
  } catch (error) {
    console.log(error.message);
  }
});

router.use("/filter", filter);

export default router;
