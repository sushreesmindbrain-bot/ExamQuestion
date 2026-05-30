import Exam from "../models/Exam.js";

// Get exam by ID
export const getExam = async (req, res) => {
  try {
    const { id } = req.params;
    const exam = await Exam.findById(id);

    if (!exam) {
      return res.status(404).json({ message: "Exam not found" });
    }

    res.status(200).json(exam);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching exam", error: error.message });
  }
};

// Get all exams
export const getExams = async (req, res) => {
  try {
    const exams = await Exam.find();
    res.status(200).json(exams);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching exams", error: error.message });
  }
};

// Create a new exam
export const createExam = async (req, res) => {
  try {
    const { title, questions } = req.body;

    if (!title || !questions) {
      return res
        .status(400)
        .json({ message: "Title and questions are required" });
    }

    const exam = await Exam.create({ title, questions });
    res.status(201).json(exam);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating exam", error: error.message });
  }
};
// Delete exam by ID
export const deleteExam = async (req, res) => {
  try {
    const { id } = req.params;

    const exam = await Exam.findById(id);

    if (!exam) {
      return res.status(404).json({ message: "Exam not found" });
    }

    await Exam.findByIdAndDelete(id);

    res.status(200).json({ message: "Exam deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting exam", error: error.message });
  }
};
// Submit exam and calculate score

// export const submitExam = async (req, res) => {
//   try {
//     const { examId, answers } = req.body;

//     if (!examId || !answers) {
//       return res
//         .status(400)
//         .json({ message: "Exam ID and answers are required" });
//     }

//     const exam = await Exam.findById(examId);

//     if (!exam) {
//       return res.status(404).json({ message: "Exam not found" });
//     }

//     let score = 0;

//     exam.questions.forEach((question, index) => {
//       const userAnswer = answers[index] || [];

//       if (question.type === "MCQ") {
//         if (userAnswer[0] === question.correctAnswers[0]) {
//           score++;
//         }
//       }

//       if (question.type === "MSQ") {
//         if (
//           [...userAnswer].sort().toString() ===
//           [...question.correctAnswers].sort().toString()
//         ) {
//           score++;
//         }
//       }
//     });

//     res.status(200).json({
//       total: exam.questions.length,
//       score,
//       percentage: ((score / exam.questions.length) * 100).toFixed(2),
//     });
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Error submitting exam", error: error.message });
//   }
// };
export const submitExam = async (req, res) => {
  try {
    const { examId, answers } = req.body;

    if (!examId || !answers) {
      return res.status(400).json({ message: "Exam ID and answers are required" });
    }

    const exam = await Exam.findById(examId);

    if (!exam) {
      return res.status(404).json({ message: "Exam not found" });
    }

    let score = 0;

    exam.questions.forEach((question, index) => {
      const userAnswer = answers[index];

      // MCQ
      if (question.type === "MCQ") {
        if (userAnswer && userAnswer[0] === question.correctAnswers[0]) {
          score++;
        }
      }

      // MSQ
      if (question.type === "MSQ") {
        const correct = (question.correctAnswers || []).sort().join(",");
        const user = (userAnswer || []).sort().join(",");

        if (correct === user) {
          score++;
        }
      }
    });

    return res.status(200).json({
      total: exam.questions.length,
      score,
      percentage: Number(((score / exam.questions.length) * 100).toFixed(2))
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error submitting exam",
      error: error.message
    });
  }
};