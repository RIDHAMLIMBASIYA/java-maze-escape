import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Play, Info, X, Trophy } from 'lucide-react';

interface MainMenuProps {
  onStartGame: (difficulty: 'easy' | 'medium' | 'hard') => void;
  onShowInstructions: () => void;
  onShowLeaderboard: () => void;
  onExit: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  onStartGame,
  onShowInstructions,
  onShowLeaderboard,
  onExit
}) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6 animate-slide-up">
        
        {/* Title */}
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent animate-pulse-neon">
            MAZE
          </h1>
          <h2 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            ESCAPE
          </h2>
          <p className="text-muted-foreground text-lg">
            Navigate through the neon maze and find your way to freedom
          </p>
        </div>

        {/* Main Menu Card */}
        <Card className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-card">
          <CardHeader>
            <CardTitle className="text-center text-xl text-primary">Choose Your Challenge</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            
            {/* Difficulty Buttons */}
            <div className="space-y-3">
              <Button 
                variant="gaming" 
                size="lg" 
                className="w-full"
                onClick={() => onStartGame('easy')}
              >
                <Play className="w-5 h-5" />
                Easy Mode
              </Button>
              
              <Button 
                variant="gaming" 
                size="lg" 
                className="w-full"
                onClick={() => onStartGame('medium')}
              >
                <Play className="w-5 h-5" />
                Medium Mode
              </Button>
              
              <Button 
                variant="gaming" 
                size="lg" 
                className="w-full"
                onClick={() => onStartGame('hard')}
              >
                <Play className="w-5 h-5" />
                Hard Mode
              </Button>
            </div>

            {/* Secondary Actions */}
            <div className="pt-4 space-y-2">
              <Button 
                variant="secondary" 
                size="default" 
                className="w-full"
                onClick={onShowLeaderboard}
              >
                <Trophy className="w-4 h-4" />
                Leaderboard
              </Button>
              
              <Button 
                variant="ghost" 
                size="default" 
                className="w-full"
                onClick={onShowInstructions}
              >
                <Info className="w-4 h-4" />
                Instructions
              </Button>
              
              <Button 
                variant="ghost" 
                size="default" 
                className="w-full text-muted-foreground"
                onClick={onExit}
              >
                <X className="w-4 h-4" />
                Exit
              </Button>
            </div>

          </CardContent>
        </Card>

        {/* Controls Hint */}
        <div className="text-center text-sm text-muted-foreground">
          <p>Use arrow keys or WASD to move</p>
        </div>

      </div>
    </div>
  );
};