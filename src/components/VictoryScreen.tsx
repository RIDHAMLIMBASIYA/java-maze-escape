import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Trophy, RotateCcw, Home, Star } from 'lucide-react';

interface VictoryScreenProps {
  completionTime: number;
  difficulty: string;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
  onNextLevel: () => void;
  bestTimes: any[];
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({
  completionTime,
  difficulty,
  onPlayAgain,
  onBackToMenu,
  onNextLevel,
  bestTimes
}) => {
  const [isNewRecord, setIsNewRecord] = useState(false);

  useEffect(() => {
    // Check if this is a new record for this difficulty
    const difficultyTimes = bestTimes.filter(time => time.difficulty === difficulty);
    const bestTime = difficultyTimes.length > 0 ? Math.min(...difficultyTimes.map(t => t.completionTime)) : Infinity;
    setIsNewRecord(completionTime <= bestTime);
  }, [completionTime, difficulty, bestTimes]);

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const remainingMs = Math.floor((ms % 1000) / 10);
    
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}.${remainingMs.toString().padStart(2, '0')}`;
  };

  const getPerformanceRating = () => {
    const thresholds = {
      easy: { excellent: 30000, good: 60000, fair: 120000 },
      medium: { excellent: 60000, good: 120000, fair: 240000 },
      hard: { excellent: 120000, good: 240000, fair: 480000 }
    };

    const threshold = thresholds[difficulty as keyof typeof thresholds];
    
    if (completionTime <= threshold.excellent) return { rating: 'Excellent!', stars: 3, color: 'text-accent' };
    if (completionTime <= threshold.good) return { rating: 'Good!', stars: 2, color: 'text-primary' };
    if (completionTime <= threshold.fair) return { rating: 'Not Bad!', stars: 1, color: 'text-secondary' };
    return { rating: 'Keep Trying!', stars: 0, color: 'text-muted-foreground' };
  };

  const performance = getPerformanceRating();

  const getNextDifficulty = () => {
    if (difficulty === 'easy') return 'medium';
    if (difficulty === 'medium') return 'hard';
    return null;
  };

  const nextDifficulty = getNextDifficulty();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-6 animate-slide-up">
        
        {/* Victory Title */}
        <div className="text-center space-y-4">
          <div className="text-6xl animate-glow">🎉</div>
          <h1 className="text-4xl font-bold text-accent animate-pulse-neon">
            You Escaped!
          </h1>
          {isNewRecord && (
            <div className="text-2xl font-bold text-primary animate-glow">
              🏆 NEW RECORD! 🏆
            </div>
          )}
        </div>

        {/* Stats Card */}
        <Card className="bg-card/50 backdrop-blur-sm border-accent/20 shadow-glow">
          <CardHeader>
            <CardTitle className="text-center text-xl text-accent flex items-center justify-center gap-2">
              <Trophy className="w-5 h-5" />
              Victory Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Completion Time */}
            <div className="text-center">
              <div className="text-4xl font-bold font-mono text-primary">
                {formatTime(completionTime)}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">
                Completion Time
              </div>
            </div>

            {/* Performance Rating */}
            <div className="text-center space-y-2">
              <div className={`text-2xl font-bold ${performance.color}`}>
                {performance.rating}
              </div>
              <div className="flex justify-center gap-1">
                {Array.from({ length: 3 }, (_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < performance.stars 
                        ? 'text-accent fill-accent' 
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div className="text-center">
              <div className="text-lg font-bold text-secondary capitalize">
                {difficulty} Mode
              </div>
              <div className="text-sm text-muted-foreground">
                Difficulty Level
              </div>
            </div>

          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          
          <Button 
            variant="success" 
            size="lg" 
            className="w-full"
            onClick={onPlayAgain}
          >
            <RotateCcw className="w-5 h-5" />
            Play Again ({difficulty})
          </Button>

          {nextDifficulty && (
            <Button 
              variant="gaming" 
              size="lg" 
              className="w-full"
              onClick={onNextLevel}
            >
              <Trophy className="w-5 h-5" />
              Try {nextDifficulty} Mode
            </Button>
          )}

          <Button 
            variant="secondary" 
            size="default" 
            className="w-full"
            onClick={onBackToMenu}
          >
            <Home className="w-4 h-4" />
            Back to Menu
          </Button>

        </div>

        {/* Best Times Preview */}
        {bestTimes.length > 0 && (
          <Card className="bg-card/30 backdrop-blur-sm border-primary/10">
            <CardContent className="p-4">
              <h3 className="text-sm font-semibold text-muted-foreground mb-2 text-center">
                Your Best Times
              </h3>
              <div className="space-y-1">
                {bestTimes.slice(0, 3).map((time, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="capitalize">{time.difficulty}</span>
                    <span className="font-mono">{formatTime(time.completionTime)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

      </div>
    </div>
  );
};