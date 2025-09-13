
import React from 'react';
import { TrophyIcon } from './icons';

interface EndScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const EndScreen: React.FC<EndScreenProps> = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  let message = "";
  if (percentage === 100) {
    message = "Perfect Score! You're a true BNS maestro!";
  } else if (percentage >= 75) {
    message = "Excellent work! You have a strong command of the BNS.";
  } else if (percentage >= 50) {
    message = "Good effort! Keep studying to master the Sanhita.";
  } else {
    message = "A valiant attempt. The BNS is complex, let's try again!";
  }

  return (
    <div className="flex flex-col items-center justify-center text-center text-white p-8 animate-fade-in">
        <TrophyIcon className="w-24 h-24 text-bns-gold mb-4" />
        <h1 className="text-4xl md:text-5xl font-black text-bns-gold tracking-wider drop-shadow-lg">
            CHALLENGE COMPLETE
        </h1>
        <p className="mt-4 text-2xl font-semibold text-gray-200">
            You Scored
        </p>
        <p className="text-7xl font-bold my-2 text-white">
            {score} <span className="text-3xl text-gray-400">/ {totalQuestions}</span>
        </p>
        <p className="mt-4 text-lg md:text-xl max-w-2xl text-gray-300">
            {message}
        </p>
        <button
            onClick={onRestart}
            className="mt-12 px-10 py-4 bg-bns-gold text-bns-primary font-bold text-xl rounded-full shadow-lg transform transition-transform duration-300 hover:scale-110 hover:bg-yellow-300 focus:outline-none focus:ring-4 focus:ring-bns-accent"
        >
            PLAY AGAIN
        </button>
    </div>
  );
};

export default EndScreen;
