import React, { useState, useRef } from 'react';
import { GameController } from '../classes/GameController';
import { MainMenu } from '../components/MainMenu';
import { GameScreen } from '../components/GameScreen';
import { VictoryScreen } from '../components/VictoryScreen';
import { InstructionsScreen } from '../components/InstructionsScreen';
import { LeaderboardScreen } from '../components/LeaderboardScreen';

type Screen = 'menu' | 'game' | 'victory' | 'instructions' | 'leaderboard';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const [gameController, setGameController] = useState<GameController | null>(null);
  const [completionTime, setCompletionTime] = useState(0);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleStartGame = (selectedDifficulty: 'easy' | 'medium' | 'hard') => {
    if (canvasRef.current) {
      const controller = new GameController(canvasRef.current);
      controller.startGame(selectedDifficulty);
      setGameController(controller);
      setDifficulty(selectedDifficulty);
      setCurrentScreen('game');
    }
  };

  const handleGameWon = (time: number, diff: string) => {
    setCompletionTime(time);
    setCurrentScreen('victory');
  };

  const handlePlayAgain = () => {
    if (gameController) {
      gameController.startGame(difficulty);
      setCurrentScreen('game');
    }
  };

  const handleNextLevel = () => {
    const nextDiff = difficulty === 'easy' ? 'medium' : 'hard';
    handleStartGame(nextDiff);
  };

  const getBestTimes = () => {
    return JSON.parse(localStorage.getItem('mazeGameStats') || '[]')
      .sort((a: any, b: any) => a.completionTime - b.completionTime);
  };

  return (
    <div className="min-h-screen bg-background">
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      
      {currentScreen === 'menu' && (
        <MainMenu
          onStartGame={handleStartGame}
          onShowInstructions={() => setCurrentScreen('instructions')}
          onShowLeaderboard={() => setCurrentScreen('leaderboard')}
          onExit={() => window.close()}
        />
      )}

      {currentScreen === 'game' && gameController && (
        <GameScreen
          gameController={gameController}
          onBackToMenu={() => setCurrentScreen('menu')}
          onGameWon={handleGameWon}
        />
      )}

      {currentScreen === 'victory' && (
        <VictoryScreen
          completionTime={completionTime}
          difficulty={difficulty}
          onPlayAgain={handlePlayAgain}
          onBackToMenu={() => setCurrentScreen('menu')}
          onNextLevel={handleNextLevel}
          bestTimes={getBestTimes()}
        />
      )}

      {currentScreen === 'instructions' && (
        <InstructionsScreen onBack={() => setCurrentScreen('menu')} />
      )}

      {currentScreen === 'leaderboard' && (
        <LeaderboardScreen 
          onBack={() => setCurrentScreen('menu')} 
          bestTimes={getBestTimes()}
        />
      )}
    </div>
  );
};

export default Index;
