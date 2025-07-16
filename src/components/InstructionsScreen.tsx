import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, ArrowUp, ArrowDown, ArrowRight, Target, Timer, Trophy } from 'lucide-react';

interface InstructionsScreenProps {
  onBack: () => void;
}

export const InstructionsScreen: React.FC<InstructionsScreenProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-primary">How to Play</h1>
        </div>

        {/* Game Objective */}
        <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent">
              <Target className="w-5 h-5" />
              Objective
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-foreground">
              Navigate through the maze and reach the glowing red exit as quickly as possible!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-game-path rounded mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Dark paths are walkable</p>
              </div>
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-game-wall rounded mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Darker walls block you</p>
              </div>
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-game-exit rounded mx-auto mb-2 shadow-glow"></div>
                <p className="text-sm text-muted-foreground">Red exit is your goal</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Controls */}
        <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent">
              <ArrowUp className="w-5 h-5" />
              Controls
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-6">
              
              {/* Arrow Keys */}
              <div className="space-y-3">
                <h3 className="font-semibold text-primary">Arrow Keys</h3>
                <div className="grid grid-cols-3 gap-2 max-w-32">
                  <div></div>
                  <div className="p-2 bg-muted/50 rounded text-center">
                    <ArrowUp className="w-4 h-4 mx-auto" />
                  </div>
                  <div></div>
                  <div className="p-2 bg-muted/50 rounded text-center">
                    <ArrowLeft className="w-4 h-4 mx-auto" />
                  </div>
                  <div className="p-2 bg-muted/50 rounded text-center">
                    <ArrowDown className="w-4 h-4 mx-auto" />
                  </div>
                  <div className="p-2 bg-muted/50 rounded text-center">
                    <ArrowRight className="w-4 h-4 mx-auto" />
                  </div>
                </div>
              </div>

              {/* WASD Keys */}
              <div className="space-y-3">
                <h3 className="font-semibold text-primary">WASD Keys</h3>
                <div className="grid grid-cols-3 gap-2 max-w-32">
                  <div></div>
                  <div className="p-2 bg-muted/50 rounded text-center text-sm font-bold">W</div>
                  <div></div>
                  <div className="p-2 bg-muted/50 rounded text-center text-sm font-bold">A</div>
                  <div className="p-2 bg-muted/50 rounded text-center text-sm font-bold">S</div>
                  <div className="p-2 bg-muted/50 rounded text-center text-sm font-bold">D</div>
                </div>
              </div>

            </div>
          </CardContent>
        </Card>

        {/* Game Modes */}
        <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent">
              <Trophy className="w-5 h-5" />
              Difficulty Levels
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              
              <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                <h3 className="font-semibold text-accent mb-2">🟢 Easy Mode</h3>
                <p className="text-sm text-muted-foreground">15x15 maze with more open paths. Perfect for beginners!</p>
              </div>

              <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                <h3 className="font-semibold text-primary mb-2">🟡 Medium Mode</h3>
                <p className="text-sm text-muted-foreground">21x21 maze with moderate complexity. A good challenge!</p>
              </div>

              <div className="p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <h3 className="font-semibold text-secondary mb-2">🔴 Hard Mode</h3>
                <p className="text-sm text-muted-foreground">31x31 maze with complex paths. For maze masters only!</p>
              </div>

            </div>
          </CardContent>
        </Card>

        {/* Scoring */}
        <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent">
              <Timer className="w-5 h-5" />
              Scoring & Records
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-foreground">
              Your completion time is automatically saved. Try to beat your personal best!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-3 bg-accent/10 rounded-lg">
                <div className="text-2xl">⭐⭐⭐</div>
                <p className="text-sm font-semibold text-accent">Excellent</p>
                <p className="text-xs text-muted-foreground">Very fast completion</p>
              </div>
              <div className="text-center p-3 bg-primary/10 rounded-lg">
                <div className="text-2xl">⭐⭐</div>
                <p className="text-sm font-semibold text-primary">Good</p>
                <p className="text-xs text-muted-foreground">Fast completion</p>
              </div>
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <div className="text-2xl">⭐</div>
                <p className="text-sm font-semibold">Not Bad</p>
                <p className="text-xs text-muted-foreground">Room for improvement</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card className="bg-card/30 backdrop-blur-sm border-primary/10">
          <CardHeader>
            <CardTitle className="text-accent">💡 Pro Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Plan your route before moving quickly</li>
              <li>• Look for patterns in the maze generation</li>
              <li>• Use the pause feature to study the maze</li>
              <li>• Start with Easy mode to learn the mechanics</li>
              <li>• Your best times are saved locally</li>
            </ul>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};