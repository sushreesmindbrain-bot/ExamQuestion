import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Home() {
  const [name, setName] = useState("");
  const [exams, setExams] = useState([]);
  const [examId, setExamId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchExam = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/exams");
        if (res.data && res.data.length > 0) {
          setExams(res.data);
          setExamId(res.data[0]._id);
        } else {
          setError("No exam is available right now.");
        }
      } catch (err) {
        setError("Unable to load exam list.");
      } finally {
        setLoading(false);
      }
    };

    fetchExam();
  }, []);

  const start = () => {
    if (name.trim() && examId) {
      localStorage.setItem("name", name);
      navigate(`/exam/${examId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-blue-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md p-8 bg-gray-800/50 backdrop-blur-lg border border-blue-500/30 rounded-2xl shadow-2xl">
        <h1 className="text-4xl font-bold text-center mb-2 text-white">Exam Portal</h1>
        <p className="text-center text-gray-400 mb-8">Enter your name to start</p>
        
        <div className="space-y-4">
          <input
            type="text"
            className="w-full p-3 bg-gray-700/50 border border-blue-400/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && start()}
          />

          {!loading && !error && exams.length > 0 ? (
            <div className="p-4 bg-slate-900/70 border border-slate-700 rounded-xl">
              <p className="text-sm text-gray-400 mb-3">Choose your exam</p>
              <div className="space-y-3">
                {exams.map((exam) => (
                  <label key={exam._id} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-150 border-2 border-transparent hover:border-blue-500/50 hover:bg-slate-800/80">
                    <input
                      type="radio"
                      name="exam"
                      value={exam._id}
                      checked={examId === exam._id}
                      onChange={() => setExamId(exam._id)}
                      className="w-4 h-4 text-cyan-500 bg-slate-800 border-slate-700 focus:ring-cyan-400"
                    />
                    <div>
                      <p className="text-white font-semibold">{exam.title}</p>
                      <p className="text-gray-400 text-sm">{exam.questions.length} questions</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          ) : null}
          
          <button
            onClick={start}
            disabled={!name.trim() || loading || !!error || !examId}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:from-gray-600 disabled:to-gray-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Loading exam..." : "Start Exam →"}
          </button>
          {error ? (
            <p className="text-red-300 text-sm mt-3 text-center">{error}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}