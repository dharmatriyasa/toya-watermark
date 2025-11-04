import { useRef, useEffect } from 'react';
import { Button } from './ui/button';

interface WatermarkedImageProps {
  globalCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  imageUrl: string;
  watermarkText: string;
}

export default function WatermarkedImage({ globalCanvasRef, imageUrl, watermarkText }: WatermarkedImageProps) {
  const canvasRef = globalCanvasRef;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      ctx.font = '48px Arial';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(watermarkText, canvas.width / 2, canvas.height / 2);
      ctx.restore(); 
    };

    img.onerror = () => {
      console.error('Failed to load image');
    };

    img.src = imageUrl;
  }, [imageUrl, watermarkText]);

  return (
    <div className='flex justify-center items-center h-[75vh] border border-gray-200 rounded-lg md:w-3xl w-[80vw]'>
      <canvas
        className='max-w-full max-h-full'
        ref={canvasRef}
      />
    </div>
  )
};
