import { Trophy, RotateCcw, Home } from 'lucide-react';

interface ResultsProps {
  quizNumber: number;
  score: number;
  total: number;
  onRetake: () => void;
  onBackToHome: () => void;
}

export default function Results({
  quizNumber,
  score,
  total,
  onRetake,
  onBackToHome,
}: ResultsProps) {
  const percentage = Math.round((score / total) * 100);
  const passed = percentage >= 60;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <div className="inline-block p-6 bg-black rounded-full mb-6">
            <Trophy className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-black mb-4">
            Quiz {quizNumber} Complete!
          </h1>
          <div className="w-24 h-1 bg-black mx-auto"></div>
        </div>

        <div className="bg-white border-4 border-black p-12 mb-8">
          <div className="text-center mb-8">
            <p className="text-2xl text-gray-600 mb-4">Your Score</p>
            <div className="text-8xl font-bold text-black mb-2">
              {percentage}%
            </div>
            <p className="text-3xl font-semibold text-gray-700">
              {score} / {total}
            </p>
          </div>

          <div className="border-t-2 border-gray-200 pt-8">
            <p className="text-center text-2xl font-semibold">
              {passed ? (
                <span className="text-black">Excellent Work! 🎉</span>
              ) : (
                <span className="text-gray-700">Keep Practicing! 💪</span>
              )}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={onRetake}
            className="flex items-center justify-center space-x-3 px-8 py-4 border-2 border-black text-black font-semibold text-lg hover:bg-black hover:text-white transition-all"
          >
            <RotateCcw className="w-6 h-6" />
            <span>Retake Quiz</span>
          </button>
          <button
            onClick={onBackToHome}
            className="flex items-center justify-center space-x-3 px-8 py-4 bg-black text-white font-semibold text-lg hover:bg-gray-800 transition-all"
          >
            <Home className="w-6 h-6" />
            <span>All Quizzes</span>
          </button>
        </div>
      </div>
    </div>
  );
}
