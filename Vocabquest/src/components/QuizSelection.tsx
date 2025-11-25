import { BookOpen, Trophy, ArrowRight } from 'lucide-react';

interface QuizSelectionProps {
  onSelectQuiz: (quizNumber: number) => void;
  progress: Record<number, { score: number; total: number }>;
}

export default function QuizSelection({ onSelectQuiz, progress }: QuizSelectionProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-black mb-4 tracking-tight">
            500 Most Repeated Words
          </h1>
          <p className="text-xl text-gray-600">
            Master vocabulary for competitive exams
          </p>
          <div className="w-24 h-1 bg-black mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((quizNum) => {
            const quizProgress = progress[quizNum];
            const isCompleted = quizProgress && quizProgress.score > 0;
            const percentage = quizProgress
              ? Math.round((quizProgress.score / quizProgress.total) * 100)
              : 0;

            return (
              <button
                key={quizNum}
                onClick={() => onSelectQuiz(quizNum)}
                className="group relative bg-white border-2 border-black p-8 transition-all duration-300 hover:bg-black hover:text-white"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <BookOpen className="w-8 h-8" />
                    <h2 className="text-3xl font-bold">
                      Quiz {quizNum}
                    </h2>
                  </div>
                  <ArrowRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
                </div>

                <div className="text-left space-y-2">
                  <p className="text-sm font-medium opacity-75">
                    Words {(quizNum - 1) * 50 + 1} - {quizNum * 50}
                  </p>
                  <p className="text-lg font-semibold">
                    50 Vocabulary Words
                  </p>
                </div>

                {isCompleted && (
                  <div className="mt-6 pt-6 border-t border-current">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Trophy className="w-5 h-5" />
                        <span className="font-semibold">Completed</span>
                      </div>
                      <span className="text-2xl font-bold">{percentage}%</span>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
