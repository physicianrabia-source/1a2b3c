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
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const themeConfig = gameSettings ? THEMES[gameSettings.theme] : THEMES.cinema;

  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => setFeedback(null), 1000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleStartGame = async (settings: GameSettings) => {
    setIsLoading(true);
    setError(null);
    setGameSettings(settings);
    const questions = await generateQuestions(settings, MAIN_GAME_QUESTIONS_COUNT);
    
    if (questions.length === 0) {
        setError("Failed to start game. The API key may be missing or invalid.");
        setIsLoading(false);
        return;
    }

    setMainQuestions(questions);
    setLives(INITIAL_LIVES);
    setScore(0);
    setCorrectAnswers(0);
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
      setCorrectAnswers(c => c + 1);
      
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
    // Return to the same question instead of skipping it.
    setGameState(GameState.PLAYING);
  };

  const handlePenaltyFail = () => {
    setGameState(GameState.GAMEOVER);
  };

  const handlePlayAgain = () => {
    setGameSettings(null);
    setGameState(GameState.MENU);
    setError(null);
  };

  const renderContent = () => {
    if (isLoading || error) {
      return (
        <div className={`min-h-screen w-full flex flex-col items-center justify-center p-4 ${themeConfig.bg} bg-cover bg-center ${themeConfig.text}`}>
            {isLoading && (
                <>
                    <div className="animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-white"></div>
                    <p className="text-2xl mt-6">Starting your challenge...</p>
                </>
            )}
            {error && (
                <div className="text-center bg-black/50 p-8 rounded-lg">
                    <h2 className="text-3xl font-bold text-red-500 mb-4">Error</h2>
                    <p className="text-xl mb-6">{error}</p>
                    <button onClick={handlePlayAgain} className={`text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300 ${themeConfig.primary}`}>
                        Back to Menu
                    </button>
                </div>
            )}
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
                correctAnswers={correctAnswers}
                levelReached={currentQuestionIndex + 1}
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