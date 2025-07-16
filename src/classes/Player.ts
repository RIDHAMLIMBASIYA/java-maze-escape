import { Position, Direction } from '../types/game';

export class Player {
  public position: Position;
  public size: number;
  private speed: number;

  constructor(startX: number, startY: number, tileSize: number) {
    this.position = { x: startX, y: startY };
    this.size = tileSize * 0.8; // Slightly smaller than tile for better visuals
    this.speed = 1; // Movement in grid units
  }

  public move(direction: Direction): Position {
    const newPosition = { ...this.position };
    
    switch (direction) {
      case 'up':
        newPosition.y -= this.speed;
        break;
      case 'down':
        newPosition.y += this.speed;
        break;
      case 'left':
        newPosition.x -= this.speed;
        break;
      case 'right':
        newPosition.x += this.speed;
        break;
    }

    return newPosition;
  }

  public setPosition(position: Position): void {
    this.position = position;
  }

  public render(ctx: CanvasRenderingContext2D, tileSize: number): void {
    const centerX = this.position.x * tileSize + tileSize / 2;
    const centerY = this.position.y * tileSize + tileSize / 2;
    const radius = this.size / 2;

    // Create glowing effect
    ctx.save();
    
    // Outer glow
    const gradient = ctx.createRadialGradient(
      centerX, centerY, 0,
      centerX, centerY, radius * 1.5
    );
    gradient.addColorStop(0, 'hsl(123, 100%, 60%)');
    gradient.addColorStop(0.7, 'hsl(123, 100%, 50%)');
    gradient.addColorStop(1, 'transparent');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Main player body
    ctx.fillStyle = 'hsl(123, 100%, 60%)';
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();

    // Inner highlight
    ctx.fillStyle = 'hsl(123, 100%, 80%)';
    ctx.beginPath();
    ctx.arc(centerX - radius * 0.3, centerY - radius * 0.3, radius * 0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}