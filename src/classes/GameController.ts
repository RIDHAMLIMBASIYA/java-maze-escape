import { Player } from './Player';
import { Maze } from './Maze';
import { GameState, Position, Direction, MazeConfig } from '../types/game';

export class GameController {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private player: Player;
  private maze: Maze;
  private gameState: GameState;
  private tileSize: number;
  private animationId: number | null = null;
  private keys: Set<string> = new Set();

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    
    this.gameState = {
      isPlaying: false,
      isWon: false,
      startTime: 0,
      endTime: 0,
      level: 1,
      difficulty: 'easy'
    };

    // Initialize with default maze
    this.initializeGame('easy');
    this.setupEventListeners();
  }

  private initializeGame(difficulty: 'easy' | 'medium' | 'hard'): void {
    const mazeSize = difficulty === 'easy' ? 15 : difficulty === 'medium' ? 21 : 31;
    const config: MazeConfig = {
      width: mazeSize,
      height: mazeSize,
      difficulty
    };

    this.maze = new Maze(config);
    this.player = new Player(this.maze.startPosition.x, this.maze.startPosition.y, this.tileSize);
    
    // Calculate tile size based on canvas size
    this.calculateTileSize();
    this.gameState.difficulty = difficulty;
  }

  private calculateTileSize(): void {
    const maxTileSize = Math.min(
      this.canvas.width / this.maze.width,
      this.canvas.height / this.maze.height
    );
    this.tileSize = Math.floor(maxTileSize);
  }

  private setupEventListeners(): void {
    // Keyboard controls
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
      this.handleKeyPress(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    // Prevent arrow keys from scrolling
    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
    });
  }

  private handleKeyPress(code: string): void {
    if (!this.gameState.isPlaying || this.gameState.isWon) return;

    let direction: Direction | null = null;
    
    switch (code) {
      case 'ArrowUp':
      case 'KeyW':
        direction = 'up';
        break;
      case 'ArrowDown':
      case 'KeyS':
        direction = 'down';
        break;
      case 'ArrowLeft':
      case 'KeyA':
        direction = 'left';
        break;
      case 'ArrowRight':
      case 'KeyD':
        direction = 'right';
        break;
    }

    if (direction) {
      this.movePlayer(direction);
    }
  }

  private movePlayer(direction: Direction): void {
    const newPosition = this.player.move(direction);
    
    // Check collision with walls
    if (!this.maze.isWall(newPosition.x, newPosition.y)) {
      this.player.setPosition(newPosition);
      
      // Check if player reached exit
      if (this.maze.isExit(newPosition.x, newPosition.y)) {
        this.winGame();
      }
    }
  }

  private winGame(): void {
    this.gameState.isWon = true;
    this.gameState.endTime = Date.now();
    this.gameState.isPlaying = false;
    
    // Save completion time to localStorage
    this.saveStats();
  }

  private saveStats(): void {
    const completionTime = this.gameState.endTime - this.gameState.startTime;
    const stats = {
      completionTime,
      level: this.gameState.level,
      difficulty: this.gameState.difficulty,
      timestamp: Date.now()
    };

    const existingStats = JSON.parse(localStorage.getItem('mazeGameStats') || '[]');
    existingStats.push(stats);
    
    // Keep only last 10 scores
    if (existingStats.length > 10) {
      existingStats.sort((a: any, b: any) => a.completionTime - b.completionTime);
      existingStats.splice(10);
    }
    
    localStorage.setItem('mazeGameStats', JSON.stringify(existingStats));
  }

  public startGame(difficulty: 'easy' | 'medium' | 'hard' = 'easy'): void {
    this.initializeGame(difficulty);
    this.gameState.isPlaying = true;
    this.gameState.isWon = false;
    this.gameState.startTime = Date.now();
    this.gameState.endTime = 0;
    
    this.startGameLoop();
  }

  public pauseGame(): void {
    this.gameState.isPlaying = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  public resumeGame(): void {
    if (!this.gameState.isWon) {
      this.gameState.isPlaying = true;
      this.startGameLoop();
    }
  }

  private startGameLoop(): void {
    const gameLoop = () => {
      if (this.gameState.isPlaying && !this.gameState.isWon) {
        this.render();
        this.animationId = requestAnimationFrame(gameLoop);
      }
    };
    gameLoop();
  }

  private render(): void {
    // Clear canvas
    this.ctx.fillStyle = 'hsl(220, 13%, 9%)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Center the maze on canvas
    this.ctx.save();
    const offsetX = (this.canvas.width - this.maze.width * this.tileSize) / 2;
    const offsetY = (this.canvas.height - this.maze.height * this.tileSize) / 2;
    this.ctx.translate(offsetX, offsetY);

    // Render maze and player
    this.maze.render(this.ctx, this.tileSize);
    this.player.render(this.ctx, this.tileSize);

    this.ctx.restore();
  }

  public getGameState(): GameState {
    return { ...this.gameState };
  }

  public getCompletionTime(): number {
    if (this.gameState.isWon) {
      return this.gameState.endTime - this.gameState.startTime;
    }
    return this.gameState.isPlaying ? Date.now() - this.gameState.startTime : 0;
  }

  public getBestTimes(): any[] {
    return JSON.parse(localStorage.getItem('mazeGameStats') || '[]')
      .sort((a: any, b: any) => a.completionTime - b.completionTime);
  }

  public resize(): void {
    this.calculateTileSize();
  }
}
