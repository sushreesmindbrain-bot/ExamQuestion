import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
 
export default function Exam() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/exams/${id}`)
      .then((res) => {
        setExam(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError("Failed to load exam");
        setLoading(false);
      });
  }, [id]);

  const submit = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/exams/submit",
        { examId: id, answers }
      );

      navigate("/result", {
        state: res.data,
      });
    } catch (err) {
      console.log(err);
      alert("Error submitting exam");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-cyan-400 mx-auto mb-4"></div>
          <p className="text-xl text-gray-300">Loading exam...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
        <div className="bg-red-900/30 border border-red-500 rounded-lg p-6 max-w-md text-center">
          <p className="text-red-300 text-lg">{error}</p>
        </div>
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <p className="text-xl text-gray-300">No exam found</p>
      </div>
    );
  }

  const handleOptionChange = (i, opt, type) => {
    setAnswers((prev) => {
      if (type === "MCQ") {
        return { ...prev, [i]: [opt] };
      }

      const prevArr = prev[i] || [];

      if (prevArr.includes(opt)) {
        return {
          ...prev,
          [i]: prevArr.filter((o) => o !== opt),
        };
      } else {
        return {
          ...prev,
          [i]: [...prevArr, opt],
        };
      }
    });
  };

  const answeredQuestions = Object.keys(answers).length;
  const totalQuestions = exam.questions.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                {exam.title}
              </h1>
              <p className="text-gray-300">Answer all questions carefully</p>
            </div>
            <div className="text-right">
              <p className="text-cyan-400 font-bold text-lg">
                {answeredQuestions}/{totalQuestions}
              </p>
              <p className="text-gray-400 text-sm">Questions Answered</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-gray-800/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(answeredQuestions / totalQuestions) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6 mb-10">
          {exam.questions.map((q, i) => (
            <div
              key={i}
              className={`p-6 rounded-xl border-2 backdrop-blur-sm transition-all duration-300 ${
                q.type === "MCQ"
                  ? "bg-blue-900/20 border-blue-500/50 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/20"
                  : "bg-purple-900/20 border-purple-500/50 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/20"
              }`}
            >
              {/* Question number and type badge */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-bold text-white">{q.question}</h3>
                </div>
                <span
                  className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ml-4 ${
                    q.type === "MCQ"
                      ? "bg-blue-500/40 text-blue-200 border border-blue-400/50"
                      : "bg-purple-500/40 text-purple-200 border border-purple-400/50"
                  }`}
                >
                  {q.type === "MCQ" ? "🔘 Single Choice" : "☑️ Multiple Choice"}
                </span>
              </div>

              {/* Options */}
              <div className="space-y-2 ml-11">
                {q.options.map((opt) => (
                  <label
                    key={opt}
                    className={`flex items-center p-4 rounded-lg cursor-pointer transition-all duration-200 border-2 ${
                      q.type === "MCQ"
                        ? answers[i]?.[0] === opt
                          ? "bg-blue-600/40 border-blue-400"
                          : "bg-gray-800/50 border-gray-700/50 hover:border-blue-400/50"
                        : answers[i]?.includes(opt)
                        ? "bg-purple-600/40 border-purple-400"
                        : "bg-gray-800/50 border-gray-700/50 hover:border-purple-400/50"
                    }`}
                  >
                    <input
                      type={q.type === "MCQ" ? "radio" : "checkbox"}
                      name={`question-${i}`}
                      checked={
                        q.type === "MCQ"
                          ? answers[i]?.[0] === opt
                          : answers[i]?.includes(opt)
                      }
                      onChange={() => handleOptionChange(i, opt, q.type)}
                      className="w-5 h-5 cursor-pointer"
                    />
                    <span className="ml-3 text-white font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Submit Section */}
        <div className="sticky bottom-0 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent pt-6 pb-4">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-gradient-to-r from-slate-800/80 to-purple-800/80 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  <p className="text-gray-300 text-sm mb-1">Exam Status</p>
                  <p className="text-white font-semibold">
                    {answeredQuestions === totalQuestions ? (
                      <span className="text-green-400">✓ All questions answered</span>
                    ) : (
                      <span className="text-yellow-400">
                        ⚠️ {totalQuestions - answeredQuestions} questions remaining
                      </span>
                    )}
                  </p>
                </div>
                <button
                  onClick={submit}
                  className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 active:scale-95 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/50"
                >
                  🚀 Submit Exam
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}