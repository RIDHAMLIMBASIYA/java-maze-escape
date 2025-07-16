import React, { useState, useEffect } from 'react';
import { GameCanvas } from './GameCanvas';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { GameController } from '../classes/GameController';
import { Pause, Play, Home, RotateCcw } from 'lucide-react';

interface GameScreenProps {
  gameController: GameController;
  onBackToMenu: () => void;
  onGameWon: (completionTime: number, difficulty: string) => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  gameController,
  onBackToMenu,
  onGameWon
}) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [gameState, setGameState] = useState(gameController.getGameState());

  useEffect(() => {
    const interval = setInterval(() => {
      const newGameState = gameController.getGameState();
      setGameState(newGameState);
      
      if (newGameState.isWon) {
        const completionTime = gameController.getCompletionTime();
        onGameWon(completionTime, newGameState.difficulty);
      } else {
        setCurrentTime(gameController.getCompletionTime());
      }
    }, 100);

    return () => clearInterval(interval);
  }, [gameController, onGameWon]);

  const handlePause = () => {
    if (isPaused) {
      gameController.resumeGame();
    } else {
      gameController.pauseGame();
    }
    setIsPaused(!isPaused);
  };

  const handleRestart = () => {
    gameController.startGame(gameState.difficulty);
    setIsPaused(false);
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const remainingMs = Math.floor((ms % 1000) / 10);
    
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}.${remainingMs.toString().padStart(2, '0')}`;
  };

  const canvasWidth = Math.min(800, window.innerWidth - 40);
  const canvasHeight = Math.min(600, window.innerHeight - 200);

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto space-y-4">
        
        {/* Game Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* Game Info */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary font-mono">
                    {formatTime(currentTime)}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">
                    Time
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-lg font-bold text-accent capitalize">
                    {gameState.difficulty}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">
                    Difficulty
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Game Controls */}
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="default"
              onClick={handlePause}
              disabled={gameState.isWon}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              {isPaused ? 'Resume' : 'Pause'}
            </Button>
            
            <Button
              variant="outline"
              size="default"
              onClick={handleRestart}
            >
              <RotateCcw className="w-4 h-4" />
              Restart
            </Button>
            
            <Button
              variant="ghost"
              size="default"
              onClick={onBackToMenu}
            >
              <Home className="w-4 h-4" />
              Menu
            </Button>
          </div>

        </div>

        {/* Game Canvas */}
        <div className="flex justify-center">
          <div className="relative">
            <GameCanvas
              gameController={gameController}
              width={canvasWidth}
              height={canvasHeight}
            />
            
            {/* Pause Overlay */}
            {isPaused && (
              <div className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <Card className="bg-card/90 border-primary/20">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-2xl font-bold text-primary mb-2">Game Paused</h3>
                    <p className="text-muted-foreground mb-4">Press Resume to continue</p>
                    <Button variant="gaming" onClick={handlePause}>
                      <Play className="w-4 h-4" />
                      Resume Game
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <Card className="bg-card/30 backdrop-blur-sm border-primary/10">
          <CardContent className="p-4">
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <span>🎯 Reach the glowing red exit</span>
              <span>⌨️ Use Arrow Keys or WASD to move</span>
              <span>🔥 Green walls block your path</span>
              <span>⏱️ Complete as fast as possible!</span>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};