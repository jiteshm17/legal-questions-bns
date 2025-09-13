import React, { useState, useCallback } from 'react';
import { Question, GameState } from './types';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import EndScreen from './components/EndScreen';
import { LoadingSpinner } from './components/icons';
import { generateBnsQuiz } from './services/geminiService';

const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};


const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.NotStarted);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [score, setScore] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const startQuiz = useCallback(async () => {
    setGameState(GameState.Loading);
    setError(null);
    try {
      const fetchedQuestions = await generateBnsQuiz();
      if (fetchedQuestions.length === 0) {
        throw new Error("No questions were generated.");
      }
      setQuestions(shuffleArray(fetchedQuestions));
      setScore(0);
      setGameState(GameState.InProgress);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      setError(errorMessage);
      setGameState(GameState.NotStarted); // Revert to start screen on error
    }
  }, []);

  const handleQuizEnd = (finalScore: number) => {
    setScore(finalScore);
    setGameState(GameState.Finished);
  };

  const restartQuiz = () => {
    setQuestions([]);
    setScore(0);
    setGameState(GameState.NotStarted);
  };
  
  const renderContent = () => {
    switch (gameState) {
      case GameState.NotStarted:
        return <StartScreen onStart={startQuiz} />;
      case GameState.Loading:
        return (
          <div className="text-white text-center">
            <LoadingSpinner className="h-16 w-16 mx-auto text-bns-gold" />
            <p className="mt-4 text-xl">Generating your legal challenge...</p>
          </div>
        );
      case GameState.InProgress:
        return <QuizScreen questions={questions} onQuizEnd={handleQuizEnd} />;
      case GameState.Finished:
        return <EndScreen score={score} totalQuestions={questions.length} onRestart={restartQuiz} />;
      default:
        return <StartScreen onStart={startQuiz} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-bns-primary via-bns-secondary to-bns-primary flex flex-col items-center justify-center font-sans">
      <main className="w-full h-full flex flex-col items-center justify-center p-4">
        {error && (
            <div className="bg-red-500 text-white p-4 rounded-lg mb-4 max-w-md text-center" role="alert">
                <strong>Error:</strong> {error}
            </div>
        )}
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
