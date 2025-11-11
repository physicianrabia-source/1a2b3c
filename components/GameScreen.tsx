
import React, { useState, useEffect, FormEvent } from 'react';
import { Question } from '../types';
import { THEMES } from '../constants';

interface GameScreenProps {
  question: Question;
  lives: number;
  score: number;
  questionNumber: number;
  totalQuestions: number;
  themeConfig: typeof THEMES[string];
  onSubmitAnswer: (answer: string) => void;
  feedback: 'correct' | 'incorrect' | null;
}

const LifeIndicator: React.FC<{ count: number }> = ({ count }) => (
  <div className="flex items-center space-x-2">
    <span className="text-lg font-bold">Lives:</span>
    <div className="flex space-x-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-7 h-7 text-red-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path></svg>
      ))}
    </div>
  </div>
);

const GameScreen: React.FC<GameScreenProps> = ({ question, lives, score, questionNumber, totalQuestions, themeConfig, onSubmitAnswer, feedback }) => {
  const [answer, setAnswer] = useState('');
  const [feedbackClass, setFeedbackClass] = useState('');

  useEffect(() => {
    if (feedback) {
      setFeedbackClass(feedback === 'correct' ? 'border-green-500' : 'border-red-500');
      const timer = setTimeout(() => setFeedbackClass(''), 1000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (answer.trim()) {
      onSubmitAnswer(answer);
      setAnswer('');
    }
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 ${themeConfig.text} transition-colors duration-500`}>
      <div className="w-full max-w-3xl">
        <header className="flex justify-between items-center mb-6 bg-black/30 backdrop-blur-sm p-4 rounded-xl">
          <div className="text-lg font-bold">Score: {score}</div>
          <div className="text-lg font-bold">Question: {questionNumber}/{totalQuestions}</div>
          <LifeIndicator count={lives} />
        </header>

        <main className="bg-black/40 backdrop-blur-lg shadow-2xl rounded-2xl p-8 md:p-12 text-center border border-white/20">
          <p className="text-2xl md:text-3xl font-light mb-8 leading-relaxed">
            {question.question}
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className={`flex-grow text-lg p-4 rounded-lg border-2 transition-all duration-300 focus:ring-4 focus:outline-none ${themeConfig.secondary} ${feedbackClass || `focus:ring-opacity-50 ${themeConfig.primary.replace('bg-', 'ring-')}`}`}
              autoFocus
            />
            <button
              type="submit"
              className={`text-white font-bold py-4 px-8 rounded-lg text-lg transition duration-300 ease-in-out transform hover:scale-105 ${themeConfig.primary}`}
            >
              Submit
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default GameScreen;
