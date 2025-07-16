import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Trophy, Medal, Award } from 'lucide-react';

interface LeaderboardScreenProps {
  onBack: () => void;
  bestTimes: any[];
}

export const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ onBack, bestTimes }) => {
  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const remainingMs = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}.${remainingMs.toString().padStart(2, '0')}`;
  };

  const getRankIcon = (index: number) => {
    if (index === 0) return <Trophy className="w-5 h-5 text-accent" />;
    if (index === 1) return <Medal className="w-5 h-5 text-primary" />;
    if (index === 2) return <Award className="w-5 h-5 text-secondary" />;
    return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold">{index + 1}</span>;
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-primary">Leaderboard</h1>
        </div>

        <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="text-center text-xl text-accent">Your Best Times</CardTitle>
          </CardHeader>
          <CardContent>
            {bestTimes.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No games completed yet. Start playing to see your records!</p>
            ) : (
              <div className="space-y-2">
                {bestTimes.map((time, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      {getRankIcon(index)}
                      <span className="capitalize font-semibold">{time.difficulty}</span>
                    </div>
                    <span className="font-mono text-lg">{formatTime(time.completionTime)}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};