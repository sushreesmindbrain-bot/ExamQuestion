import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema({
    question: String,
    type: { type: String, enum : ["MCQ","MSQ"]},
    options: [String],
    correctAnswers: [String]
});

const ExamSchema = new mongoose.Schema({
    title: String,
    questions: [QuestionSchema]
});

export default mongoose.model("Exam", ExamSchema);