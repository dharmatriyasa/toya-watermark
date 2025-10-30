import { useRef, useState } from "react";
import InputTextWatermark from "~/components/InputTextWatermark";
import Navbar from "~/components/Navbar";
import PlaceholderWatermark from "~/components/PlaceholderWatermark";
import { Button } from "~/components/ui/button";
import UploadImage from "~/components/UploadImage";
import WatermarkedImage from "~/components/WatermarkedImage";

export function Welcome() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null)
  const [textWatermark, setTextWatermark] = useState<string | null>(null)

  const downloadImage = () => {
    if (!canvasRef.current) return;

    const link = document.createElement("a");
    link.download = "canvas-image.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <main className="flex flex-col">
      <Navbar className="px-48"/>
      <div className="flex flex-col items-center justify-center pt-8 pb-4">
        {!fileUrl && 
        <PlaceholderWatermark 
          onImageSelect={(_, previewUrl) => {
            setFileUrl(previewUrl)
          }}
        />
        }
        {fileUrl && 
        <WatermarkedImage 
          globalCanvasRef={canvasRef}
          imageUrl={fileUrl}
          watermarkText={textWatermark ?? "Sample Watermark"}
        />
        }
        <div className="py-2"></div>
        <InputTextWatermark 
          className="w-3xl flex flex-row justify-center items-center"
          onTextSubmitted={(text) => {
            setTextWatermark(text)
          }}
        />
        <div className="py-2"></div>
        <div className="w-3xl flex flex-row justify-center items-center">
          <Button
            className="flex-1"
            onClick={downloadImage}
          >
            Download
          </Button>
          <div className="px-4"></div>
          <UploadImage
            className="flex flex-1"
            onImageSelect={(_, previewUrl) => {
              setFileUrl(previewUrl)
            }}
          />
        </div>
      </div>
    </main>
  );
}
