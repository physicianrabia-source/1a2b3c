
import React, { useState, useEffect, FormEvent } from 'react';
import { GameSettings, Question } from '../types';
import { generateQuestions } from '../services/geminiService';
import { PENALTY_ROUND_QUESTIONS_COUNT, THEMES } from '../constants';

interface PenaltyRoundProps {
  settings: GameSettings;
  themeConfig: typeof THEMES[string];
  onSuccess: () => void;
  onFail: () => void;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center space-y-4">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
        <p className="text-xl">Generating penalty questions...</p>
    </div>
);

const PenaltyRound: React.FC<PenaltyRoundProps> = ({ settings, themeConfig, onSuccess, onFail }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPenaltyQuestions = async () => {
      setIsLoading(true);
      const penaltyQuestions = await generateQuestions(settings, PENALTY_ROUND_QUESTIONS_COUNT);
      setQuestions(penaltyQuestions);
      setIsLoading(false);
    };
    fetchPenaltyQuestions();
  }, [settings]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) return;

    const currentQuestion = questions[currentIndex];
    const isCorrect = answer.trim().toLowerCase() === currentQuestion.answer.toLowerCase();

    setAnswer('');

    if (isCorrect) {
      if (currentIndex + 1 === PENALTY_ROUND_QUESTIONS_COUNT) {
        onSuccess();
      } else {
        setCurrentIndex(prev => prev + 1);
      }
    } else {
      onFail();
    }
  };
  
  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 ${themeConfig.text}`}>
          <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 ${themeConfig.text} transition-colors duration-500`}>
      <div className="w-full max-w-3xl text-center">
        <header className="mb-6 bg-red-900/50 backdrop-blur-sm p-4 rounded-xl border-2 border-red-500">
          <h2 className="text-3xl font-bold text-red-300 animate-pulse">PENALTY ROUND</h2>
          <p className="text-lg">Answer {PENALTY_ROUND_QUESTIONS_COUNT} questions correctly to regain your life. One mistake and it's game over!</p>
        </header>

        <main className="bg-black/40 backdrop-blur-lg shadow-2xl rounded-2xl p-8 md:p-12 border border-white/20">
          <div className="text-lg font-bold mb-4">Question: {currentIndex + 1}/{PENALTY_ROUND_QUESTIONS_COUNT}</div>
          <p className="text-2xl md:text-3xl font-light mb-8 leading-relaxed">
            {questions[currentIndex]?.question}
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer..."
              className={`flex-grow text-lg p-4 rounded-lg border-2 transition-all duration-300 focus:ring-4 focus:outline-none ${themeConfig.secondary} focus:ring-opacity-50 ${themeConfig.primary.replace('bg-', 'ring-')}`}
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

export default PenaltyRound;
