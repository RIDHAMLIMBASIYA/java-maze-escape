import React, { useRef, useEffect } from 'react';
import { GameController } from '../classes/GameController';

interface GameCanvasProps {
  gameController: GameController | null;
  width: number;
  height: number;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ gameController, width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current && gameController) {
      // Set canvas size
      canvasRef.current.width = width;
      canvasRef.current.height = height;
      
      // Initialize game controller with canvas
      (gameController as any).canvas = canvasRef.current;
      (gameController as any).ctx = canvasRef.current.getContext('2d')!;
      
      // Handle resize
      gameController.resize();
    }
  }, [gameController, width, height]);

  return (
    <canvas
      ref={canvasRef}
      className="border border-border rounded-lg shadow-card bg-gradient-gaming"
      style={{ 
        imageRendering: 'pixelated',
        maxWidth: '100%',
        maxHeight: '100%'
      }}
    />
  );
};