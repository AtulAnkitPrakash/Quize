import { useState, useEffect } from 'react';
import QuizSelection from './components/QuizSelection';
import Quiz from './components/Quiz';
import Results from './components/Results';
import { supabase } from './lib/supabase';

type Screen = 'selection' | 'quiz' | 'results';

function App() {
  const [screen, setScreen] = useState<Screen>('selection');
  const [selectedQuiz, setSelectedQuiz] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState({ score: 0, total: 0 });
  const [progress, setProgress] = useState<Record<number, { score: number; total: number }>>({});

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = () => {
    const saved = localStorage.getItem('vocabProgress');
    if (saved) {
      setProgress(JSON.parse(saved));
    }
  };

  const saveProgress = (quizNum: number, score: number, total: number) => {
    const newProgress = {
      ...progress,
      [quizNum]: { score, total },
    };
    setProgress(newProgress);
    localStorage.setItem('vocabProgress', JSON.stringify(newProgress));
  };

  const handleSelectQuiz = (quizNumber: number) => {
    setSelectedQuiz(quizNumber);
    setScreen('quiz');
  };

  const handleQuizComplete = async (score: number, total: number) => {
    setQuizScore({ score, total });
    if (selectedQuiz) {
      saveProgress(selectedQuiz, score, total);

      try {
        await supabase.from('user_progress').insert({
          quiz_number: selectedQuiz,
          completed: true,
          score,
          total_questions: total,
          completed_at: new Date().toISOString(),
        });
      } catch (error) {
        console.error('Error saving progress:', error);
      }
    }
    setScreen('results');
  };

  const handleRetakeQuiz = () => {
    setScreen('quiz');
  };

  const handleBackToHome = () => {
    setSelectedQuiz(null);
    setScreen('selection');
  };

  return (
    <>
      {screen === 'selection' && (
        <QuizSelection onSelectQuiz={handleSelectQuiz} progress={progress} />
      )}
      {screen === 'quiz' && selectedQuiz && (
        <Quiz
          quizNumber={selectedQuiz}
          onBack={handleBackToHome}
          onComplete={handleQuizComplete}
        />
      )}
      {screen === 'results' && selectedQuiz && (
        <Results
          quizNumber={selectedQuiz}
          score={quizScore.score}
          total={quizScore.total}
          onRetake={handleRetakeQuiz}
          onBackToHome={handleBackToHome}
        />
      )}
    </>
  );
}

export default App;
