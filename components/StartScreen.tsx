
import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center text-white p-8 animate-fade-in">
      <h1 className="text-5xl md:text-7xl font-black text-bns-gold tracking-wider drop-shadow-lg">
        THE BNS CHALLENGE
      </h1>
      <p className="mt-6 text-lg md:text-xl max-w-2xl text-gray-300">
        Step into the arena and test your knowledge of the Bharatiya Nyaya Sanhita, 2023. Are you ready to face the ultimate legal challenge?
      </p>
      <button
        onClick={onStart}
        className="mt-12 px-10 py-4 bg-bns-gold text-bns-primary font-bold text-xl rounded-full shadow-lg transform transition-transform duration-300 hover:scale-110 hover:bg-yellow-300 focus:outline-none focus:ring-4 focus:ring-bns-accent"
      >
        START THE CHALLENGE
      </button>
    </div>
  );
};

export default StartScreen;
