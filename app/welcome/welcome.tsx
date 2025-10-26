import { useRef, useState } from "react";
import PlaceholderWatermark from "~/components/PlaceholderWatermark";
import { Button } from "~/components/ui/button";
import UploadImage from "~/components/UploadImage";
import WatermarkedImage from "~/components/WatermarkedImage";

export function Welcome() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null)

  const downloadImage = () => {
    if (!canvasRef.current) return;

    const link = document.createElement("a");
    link.download = "canvas-image.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <main className="flex flex-col items-center justify-center pt-16 pb-4">
      {!fileUrl && 
      <PlaceholderWatermark />
      }
      {fileUrl && 
      <WatermarkedImage 
        globalCanvasRef={canvasRef}
        imageUrl={fileUrl}
        watermarkText="Sample Watermark"
      />
      }
      <div className="py-4"></div>
      <div className="w-3xl flex flex-row justify-center items-center">
        <Button
          className="flex-1"
          onClick={downloadImage}
        >
          Download
        </Button>
        <div className="px-8"></div>
        <UploadImage
          className="flex flex-1"
          onImageSelect={(_, previewUrl) => {
            setFileUrl(previewUrl)
          }}
        />
      </div>
    </main>
  );
}
