import express from "express";
import Task from "../../models/Task.js";

const router = express.Router();

router.get("/all", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    console.log(error.message);
  }
});

router.get("/pending", async (req, res) => {
  try {
    const tasks = await Task.find({ status: "Pending" });
    res.json(tasks);
  } catch (error) {
    console.log(error.message);
  }
});

router.get("/done", async (req, res) => {
  try {
    const tasks = await Task.find({ status: "Done" });
    res.json(tasks);
  } catch (error) {
    console.log(error.message);
  }
});

router.get("/incomplete", async (req, res) => {
  try {
    const tasks = await Task.find({ status: "Incomplete" });
    res.json(tasks);
  } catch (error) {
    console.log(error.message);
  }
});

export default router;
