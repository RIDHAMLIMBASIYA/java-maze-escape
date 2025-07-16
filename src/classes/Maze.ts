import { Tile, Position, MazeConfig } from '../types/game';

export class Maze {
  public tiles: Tile[][];
  public width: number;
  public height: number;
  public startPosition: Position;
  public exitPosition: Position;

  constructor(config: MazeConfig) {
    this.width = config.width;
    this.height = config.height;
    this.tiles = [];
    this.startPosition = { x: 1, y: 1 };
    this.exitPosition = { x: this.width - 2, y: this.height - 2 };
    
    this.generateMaze(config.difficulty);
  }

  private generateMaze(difficulty: 'easy' | 'medium' | 'hard'): void {
    // Initialize all tiles as walls
    this.tiles = Array(this.height).fill(null).map((_, y) =>
      Array(this.width).fill(null).map((_, x) => ({
        x,
        y,
        type: 'wall' as const
      }))
    );

    // Set start and exit
    this.tiles[this.startPosition.y][this.startPosition.x].type = 'path';
    this.tiles[this.exitPosition.y][this.exitPosition.x].type = 'exit';

    // Generate maze using recursive backtracking
    this.generatePaths(this.startPosition.x, this.startPosition.y);
    
    // Ensure path to exit exists
    this.ensurePathToExit();
    
    // Add complexity based on difficulty
    this.addComplexity(difficulty);
  }

  private generatePaths(x: number, y: number): void {
    const directions = [
      { x: 0, y: -2 }, // Up
      { x: 2, y: 0 },  // Right
      { x: 0, y: 2 },  // Down
      { x: -2, y: 0 }  // Left
    ];

    // Shuffle directions for randomness
    for (let i = directions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [directions[i], directions[j]] = [directions[j], directions[i]];
    }

    for (const direction of directions) {
      const newX = x + direction.x;
      const newY = y + direction.y;

      if (this.isValidPosition(newX, newY) && this.tiles[newY][newX].type === 'wall') {
        // Create path to new position
        this.tiles[y + direction.y / 2][x + direction.x / 2].type = 'path';
        this.tiles[newY][newX].type = 'path';
        
        // Recursively generate from new position
        this.generatePaths(newX, newY);
      }
    }
  }

  private ensurePathToExit(): void {
    // Simple pathfinding to ensure exit is reachable
    const visited = new Set<string>();
    const queue = [this.startPosition];
    
    while (queue.length > 0) {
      const current = queue.shift()!;
      const key = `${current.x},${current.y}`;
      
      if (visited.has(key)) continue;
      visited.add(key);
      
      if (current.x === this.exitPosition.x && current.y === this.exitPosition.y) {
        return; // Path exists
      }
      
      // Check adjacent cells
      const neighbors = [
        { x: current.x - 1, y: current.y },
        { x: current.x + 1, y: current.y },
        { x: current.x, y: current.y - 1 },
        { x: current.x, y: current.y + 1 }
      ];
      
      for (const neighbor of neighbors) {
        if (this.isValidPosition(neighbor.x, neighbor.y) && 
            this.tiles[neighbor.y][neighbor.x].type !== 'wall' &&
            !visited.has(`${neighbor.x},${neighbor.y}`)) {
          queue.push(neighbor);
        }
      }
    }
    
    // If no path exists, create one
    this.createDirectPath();
  }

  private createDirectPath(): void {
    let x = this.startPosition.x;
    let y = this.startPosition.y;
    
    // Create path towards exit
    while (x !== this.exitPosition.x || y !== this.exitPosition.y) {
      if (x < this.exitPosition.x) x++;
      else if (x > this.exitPosition.x) x--;
      else if (y < this.exitPosition.y) y++;
      else if (y > this.exitPosition.y) y--;
      
      if (this.isValidPosition(x, y)) {
        this.tiles[y][x].type = x === this.exitPosition.x && y === this.exitPosition.y ? 'exit' : 'path';
      }
    }
  }

  private addComplexity(difficulty: 'easy' | 'medium' | 'hard'): void {
    const pathCount = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 15 : 25;
    
    // Add random paths to make maze more complex
    for (let i = 0; i < pathCount; i++) {
      const x = Math.floor(Math.random() * (this.width - 2)) + 1;
      const y = Math.floor(Math.random() * (this.height - 2)) + 1;
      
      if (this.tiles[y][x].type === 'wall') {
        this.tiles[y][x].type = 'path';
      }
    }
  }

  private isValidPosition(x: number, y: number): boolean {
    return x >= 0 && x < this.width && y >= 0 && y < this.height;
  }

  public isWall(x: number, y: number): boolean {
    if (!this.isValidPosition(x, y)) return true;
    return this.tiles[y][x].type === 'wall';
  }

  public isExit(x: number, y: number): boolean {
    if (!this.isValidPosition(x, y)) return false;
    return this.tiles[y][x].type === 'exit';
  }

  public render(ctx: CanvasRenderingContext2D, tileSize: number): void {
    ctx.save();

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const tile = this.tiles[y][x];
        const pixelX = x * tileSize;
        const pixelY = y * tileSize;

        switch (tile.type) {
          case 'wall':
            ctx.fillStyle = 'hsl(220, 13%, 6%)';
            ctx.fillRect(pixelX, pixelY, tileSize, tileSize);
            
            // Add subtle border
            ctx.strokeStyle = 'hsl(220, 13%, 10%)';
            ctx.lineWidth = 1;
            ctx.strokeRect(pixelX, pixelY, tileSize, tileSize);
            break;

          case 'path':
            ctx.fillStyle = 'hsl(220, 13%, 18%)';
            ctx.fillRect(pixelX, pixelY, tileSize, tileSize);
            break;

          case 'exit':
            // Create glowing exit
            const gradient = ctx.createRadialGradient(
              pixelX + tileSize / 2, pixelY + tileSize / 2, 0,
              pixelX + tileSize / 2, pixelY + tileSize / 2, tileSize / 2
            );
            gradient.addColorStop(0, 'hsl(0, 100%, 70%)');
            gradient.addColorStop(0.5, 'hsl(0, 100%, 60%)');
            gradient.addColorStop(1, 'hsl(0, 100%, 40%)');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(pixelX, pixelY, tileSize, tileSize);
            
            // Add pulsing glow effect
            ctx.save();
            ctx.shadowColor = 'hsl(0, 100%, 60%)';
            ctx.shadowBlur = 20;
            ctx.fillStyle = 'hsl(0, 100%, 60%)';
            ctx.fillRect(pixelX + tileSize * 0.25, pixelY + tileSize * 0.25, 
                        tileSize * 0.5, tileSize * 0.5);
            ctx.restore();
            break;
        }
      }
    }

    ctx.restore();
  }
}