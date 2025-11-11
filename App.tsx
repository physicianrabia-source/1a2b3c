
import React, { useState, useEffect } from 'react';
import { GameState, GameSettings, Question } from './types';
import { THEMES, INITIAL_LIVES, MAIN_GAME_QUESTIONS_COUNT } from './constants';
import { generateQuestions } from './services/geminiService';
import StartMenu from './components/StartMenu';
import GameScreen from './components/GameScreen';
import PenaltyRound from './components/PenaltyRound';
import GameOverScreen from './components/GameOverScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [gameSettings, setGameSettings] = useState<GameSettings | null>(null);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [score, setScore] = useState(0);
  const [mainQuestions, setMainQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const themeConfig = gameSettings ? THEMES[gameSettings.theme] : THEMES.cinema;

  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => setFeedback(null), 1000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleStartGame = async (settings: GameSettings) => {
    setIsLoading(true);
    setGameSettings(settings);
    const questions = await generateQuestions(settings, MAIN_GAME_QUESTIONS_COUNT);
    setMainQuestions(questions);
    setLives(INITIAL_LIVES);
    setScore(0);
    setCurrentQuestionIndex(0);
    setGameState(GameState.PLAYING);
    setIsLoading(false);
  };

  const handleAnswerSubmit = (answer: string) => {
    const currentQuestion = mainQuestions[currentQuestionIndex];
    const isCorrect = answer.trim().toLowerCase() === currentQuestion.answer.toLowerCase();

    if (isCorrect) {
      setFeedback('correct');
      setScore(s => s + 100);
      
      if (currentQuestionIndex + 1 === mainQuestions.length) {
        setGameState(GameState.WIN);
      } else {
        setCurrentQuestionIndex(i => i + 1);
      }
    } else {
      setFeedback('incorrect');
      const newLives = lives - 1;
      setLives(newLives);
      if (newLives > 0) {
        setGameState(GameState.PENALTY);
      } else {
        setGameState(GameState.GAMEOVER);
      }
    }
  };

  const handlePenaltySuccess = () => {
    setLives(l => Math.min(INITIAL_LIVES, l + 1));
    if (currentQuestionIndex + 1 >= mainQuestions.length) {
       setGameState(GameState.WIN);
    } else {
       setCurrentQuestionIndex(i => i + 1);
       setGameState(GameState.PLAYING);
    }
  };

  const handlePenaltyFail = () => {
    setGameState(GameState.GAMEOVER);
  };

  const handlePlayAgain = () => {
    setGameSettings(null);
    setGameState(GameState.MENU);
  };
  
  const correctAnswersCount = mainQuestions.slice(0, currentQuestionIndex).length;

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className={`min-h-screen w-full flex flex-col items-center justify-center p-4 ${themeConfig.bg} bg-cover bg-center ${themeConfig.text}`}>
            <div className="animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-white"></div>
            <p className="text-2xl mt-6">Starting your challenge...</p>
        </div>
      );
    }
    
    switch (gameState) {
      case GameState.MENU:
        return <StartMenu onStart={handleStartGame} />;
      case GameState.PLAYING:
        return (
          <GameScreen
            question={mainQuestions[currentQuestionIndex]}
            lives={lives}
            score={score}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={mainQuestions.length}
            themeConfig={themeConfig}
            onSubmitAnswer={handleAnswerSubmit}
            feedback={feedback}
          />
        );
      case GameState.PENALTY:
        if (!gameSettings) return null;
        return (
            <PenaltyRound
                settings={gameSettings}
                themeConfig={themeConfig}
                onSuccess={handlePenaltySuccess}
                onFail={handlePenaltyFail}
            />
        );
      case GameState.GAMEOVER:
      case GameState.WIN:
        return (
            <GameOverScreen
                score={score}
                correctAnswers={correctAnswersCount + (gameState === GameState.WIN ? 1 : 0)}
                levelReached={currentQuestionIndex + (gameState === GameState.WIN ? 1 : 0)}
                themeConfig={themeConfig}
                onPlayAgain={handlePlayAgain}
                isWin={gameState === GameState.WIN}
            />
        );
      default:
        return null;
    }
  };
  
  return (
    <div className={`min-h-screen w-full bg-cover bg-center bg-fixed transition-all duration-500 ${themeConfig.bg}`}>
      {renderContent()}
    </div>
  );
};

export default App;
