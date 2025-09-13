import React, { useState, useEffect } from 'react';
import { Question } from '../types';

interface QuizScreenProps {
  questions: Question[];
  onQuizEnd: (finalScore: number) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ questions, onQuizEnd }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const isAnswered = selectedAnswer !== null;

  useEffect(() => {
    setSelectedAnswer(null);
    setShowFeedback(false);
  }, [currentQuestionIndex]);

  const handleAnswerClick = (index: number) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    if (index === currentQuestion.correctAnswerIndex) {
      setScore(prev => prev + 1);
    }
    setShowFeedback(true);
  };
  
  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      onQuizEnd(score);
    }
  };

  const getButtonClass = (index: number) => {
    if (!isAnswered) {
      return "bg-bns-secondary hover:bg-bns-purple";
    }
    if (index === currentQuestion.correctAnswerIndex) {
      return "bg-bns-correct";
    }
    if (index === selectedAnswer) {
      return "bg-bns-incorrect";
    }
    return "bg-bns-secondary opacity-60";
  };
  
  return (
    <div className="w-full max-w-4xl p-4 md:p-8 text-white animate-fade-in">
        <div className="flex justify-between items-center mb-6">
            <div className="text-xl font-bold">Question {currentQuestionIndex + 1} / {questions.length}</div>
            <div className="text-xl font-bold text-bns-gold" aria-live="polite">Score: {score}</div>
        </div>
        
        <div className="bg-bns-secondary p-6 rounded-lg shadow-2xl mb-6 border-2 border-bns-purple">
            <h2 className="text-2xl md:text-3xl font-semibold leading-snug">{currentQuestion.questionText}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.options.map((option, index) => (
                <button
                    key={index}
                    onClick={() => handleAnswerClick(index)}
                    disabled={isAnswered}
                    className={`w-full p-4 rounded-lg text-left text-lg font-semibold transition-all duration-300 transform ${getButtonClass(index)} ${!isAnswered ? 'hover:scale-105' : 'cursor-not-allowed'}`}
                >
                    <span className="font-bold text-bns-accent mr-3">{String.fromCharCode(65 + index)}.</span>
                    {option}
                </button>
            ))}
        </div>

        {showFeedback && (
             <div className="mt-6 p-4 bg-gray-800 rounded-lg animate-fade-in border border-bns-gold" aria-live="polite">
                <h3 className="text-xl font-bold text-bns-gold mb-2">Explanation</h3>
                <p className="text-gray-300">{currentQuestion.explanation}</p>
                 <button 
                    onClick={handleNext}
                    className="mt-4 w-full py-3 bg-bns-gold text-bns-primary font-bold rounded-lg hover:bg-yellow-300 transition-colors"
                 >
                    {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                 </button>
            </div>
        )}
    </div>
  );
};

export default QuizScreen;
