import { useState, useEffect } from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';
import { supabase, Word } from '../lib/supabase';

interface QuizProps {
  quizNumber: number;
  onBack: () => void;
  onComplete: (score: number, total: number) => void;
}

interface Question {
  word: Word;
  options: string[];
  correctAnswer: string;
}

export default function Quiz({ quizNumber, onBack, onComplete }: QuizProps) {
  const [words, setWords] = useState<Word[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWords();
  }, [quizNumber]);

  const fetchWords = async () => {
    try {
      const { data, error } = await supabase
        .from('words')
        .select('*')
        .eq('quiz_number', quizNumber)
        .order('word_number');

      if (error) throw error;

      if (data && data.length > 0) {
        setWords(data);
        generateQuestions(data);
      }
    } catch (error) {
      console.error('Error fetching words:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateQuestions = (wordList: Word[]) => {
    const shuffled = [...wordList].sort(() => Math.random() - 0.5);
    const quizQuestions = shuffled.map((word) => {
      const correctAnswer = word.meaning;
      const otherWords = wordList.filter((w) => w.id !== word.id);
      const randomOptions = otherWords
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((w) => w.meaning);

      const options = [...randomOptions, correctAnswer].sort(
        () => Math.random() - 0.5
      );

      return {
        word,
        options,
        correctAnswer,
      };
    });

    setQuestions(quizQuestions);
  };

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;

    const isCorrect =
      selectedAnswer === questions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setShowResult(true);
    setAnsweredQuestions((prev) => prev + 1);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      onComplete(score + (selectedAnswer === questions[currentQuestionIndex].correctAnswer ? 1 : 0), questions.length);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-black">Loading Quiz...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-semibold text-black mb-4">No questions available</p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-black text-white font-semibold hover:bg-gray-800"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
  const progress = ((answeredQuestions) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-black hover:text-gray-600 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Quizzes</span>
          </button>

          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-black">
              Quiz {quizNumber}
            </h1>
            <div className="text-right">
              <p className="text-sm text-gray-600">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>
              <p className="text-lg font-bold text-black">
                Score: {score}/{answeredQuestions}
              </p>
            </div>
          </div>

          <div className="w-full bg-gray-200 h-2">
            <div
              className="bg-black h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white border-2 border-black p-8 mb-8">
          <div className="mb-8">
            <p className="text-sm text-gray-600 mb-2">Word</p>
            <h2 className="text-5xl font-bold text-black mb-4">
              {currentQuestion.word.word}
            </h2>
            <p className="text-xl text-gray-700">
              Hindi: <span className="font-semibold">{currentQuestion.word.hindi}</span>
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-lg font-semibold text-black mb-4">
              Select the correct meaning:
            </p>
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrectOption = option === currentQuestion.correctAnswer;
              const showCorrect = showResult && isCorrectOption;
              const showIncorrect = showResult && isSelected && !isCorrectOption;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showResult}
                  className={`w-full text-left p-4 border-2 transition-all duration-200 ${
                    showCorrect
                      ? 'border-green-500 bg-green-50'
                      : showIncorrect
                      ? 'border-red-500 bg-red-50'
                      : isSelected
                      ? 'border-black bg-gray-100'
                      : 'border-gray-300 hover:border-black'
                  } ${showResult ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg">{option}</span>
                    {showCorrect && <Check className="w-6 h-6 text-green-500" />}
                    {showIncorrect && <X className="w-6 h-6 text-red-500" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end">
          {!showResult ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswer}
              className={`px-8 py-4 text-lg font-semibold transition-all ${
                selectedAnswer
                  ? 'bg-black text-white hover:bg-gray-800'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="px-8 py-4 bg-black text-white text-lg font-semibold hover:bg-gray-800 transition-all"
            >
              {currentQuestionIndex < questions.length - 1
                ? 'Next Question'
                : 'Complete Quiz'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
