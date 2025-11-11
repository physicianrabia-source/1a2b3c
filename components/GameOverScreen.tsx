
import React from 'react';
import { THEMES } from '../constants';

interface GameOverScreenProps {
  score: number;
  correctAnswers: number;
  levelReached: number;
  themeConfig: typeof THEMES[string];
  onPlayAgain: () => void;
  isWin: boolean;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, correctAnswers, levelReached, themeConfig, onPlayAgain, isWin }) => {
  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${themeConfig.text} transition-colors duration-500`}>
      <div className="w-full max-w-md bg-black/50 backdrop-blur-lg shadow-2xl rounded-2xl p-8 space-y-6 text-center border border-white/20">
        <h2 className="text-4xl md:text-5xl font-bold">
          {isWin ? "You Win!" : "Game Over"}
        </h2>
        <div className="space-y-4 text-lg">
          <div className="flex justify-between bg-white/10 p-3 rounded-lg">
            <span className="font-semibold">Final Score:</span>
            <span>{score}</span>
          </div>
          <div className="flex justify-between bg-white/10 p-3 rounded-lg">
            <span className="font-semibold">Correct Answers:</span>
            <span>{correctAnswers}</span>
          </div>
          <div className="flex justify-between bg-white/10 p-3 rounded-lg">
            <span className="font-semibold">Questions Answered:</span>
            <span>{levelReached}</span>
          </div>
        </div>
        <button
          onClick={onPlayAgain}
          className={`w-full text-white font-bold py-3 px-4 rounded-lg text-lg transition duration-300 ease-in-out transform hover:scale-105 ${themeConfig.primary}`}
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOverScreen;
