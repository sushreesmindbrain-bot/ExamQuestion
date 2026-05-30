import express from "express";
import {
  getExam,
  getExams,
  createExam,
  submitExam,
  deleteExam,
} from "../controllers/Exam.controller.js";
// const exams = require("./exams.json");

const router = express.Router();

// List Exams
router.get("/", getExams);

// Get Exam
router.get("/:id", getExam);

// Create Exam
router.post("/", createExam);

// Submit exam
router.post("/submit", submitExam);
// Delete Exam
router.delete("/:id", deleteExam);

export default router;
