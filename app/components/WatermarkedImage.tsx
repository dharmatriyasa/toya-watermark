import { useRef, useEffect } from 'react';
import { Button } from './ui/button';

interface WatermarkedImageProps {
  imageUrl: string;
  watermarkText: string;
}

export default function WatermarkedImage({ imageUrl, watermarkText }: WatermarkedImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      canvas.width = img.width / 2;
      canvas.height = img.height / 2;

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

  const downloadImage = () => {
    if (!canvasRef.current) return;

    const link = document.createElement("a");
    link.download = "canvas-image.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    console.log(`Dharma ganteng ${imageUrl}`),
    <div className='flex flex-col'>
      <canvas
        className='border border-neutral-600 max-w-full max-h-full'
        ref={canvasRef}
      />
      <div className='pt-8'></div>
      <Button 
        onClick={downloadImage}
      >
        Download
      </Button>
    </div>
  )
};
