export interface Position {
  x: number;
  y: number;
}

export interface Tile {
  x: number;
  y: number;
  type: 'wall' | 'path' | 'exit';
}

export interface GameState {
  isPlaying: boolean;
  isWon: boolean;
  startTime: number;
  endTime: number;
  level: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface GameStats {
  completionTime: number;
  level: number;
  difficulty: string;
  timestamp: number;
}

export type Direction = 'up' | 'down' | 'left' | 'right';

export interface MazeConfig {
  width: number;
  height: number;
  difficulty: 'easy' | 'medium' | 'hard';
}