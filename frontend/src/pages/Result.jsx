import { useLocation, useNavigate } from "react-router-dom";

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const percentage = state ? ((state.score / state.total) * 100).toFixed(2) : 0;
  const isPassed = percentage >= 50;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center px-4">
      <div className="w-full max-w-md p-8 bg-gray-800/50 backdrop-blur-lg border border-gray-500/30 rounded-2xl shadow-2xl text-center">
        <div className={`mb-6 ${isPassed ? 'text-green-400' : 'text-red-400'}`}>
          <h1 className="text-5xl font-bold mb-2">
            {isPassed ? '🎉' : '📊'}
          </h1>
          <h2 className="text-3xl font-bold mb-2">
            {isPassed ? 'Congratulations!' : 'Result'}
          </h2>
        </div>

        <div className="space-y-4 mb-8">
          <div className="bg-gray-700/50 p-6 rounded-lg">
            <p className="text-gray-300 text-lg mb-2">Your Score</p>
            <p className="text-4xl font-bold text-white">
              {state.score} / {state.total}
            </p>
          </div>

          <div className="bg-gray-700/50 p-6 rounded-lg">
            <p className="text-gray-300 text-lg mb-2">Percentage</p>
            <p className={`text-4xl font-bold ${isPassed ? 'text-green-400' : 'text-red-400'}`}>
              {percentage}%
            </p>
          </div>

          <div className={`p-4 rounded-lg ${isPassed ? 'bg-green-900/30 border border-green-500/30' : 'bg-red-900/30 border border-red-500/30'}`}>
            <p className={isPassed ? 'text-green-200' : 'text-red-200'}>
              {isPassed ? '✓ Great job! You passed the exam.' : '✗ You did not pass. Try again!'}
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          Go Back Home
        </button>
      </div>
    </div>
  );
}