import { useRef, useState } from "react";
import InputTextWatermark from "~/components/InputTextWatermark";
import Navbar from "~/components/Navbar";
import PlaceholderWatermark from "~/components/PlaceholderWatermark";
import { Button } from "~/components/ui/button";
import UploadImage from "~/components/UploadImage";
import WatermarkedImage from "~/components/WatermarkedImage";

export function Welcome() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileNameRef = useRef<string>("");
  const [fileUrl, setFileUrl] = useState<string | null>(null)
  const [textWatermark, setTextWatermark] = useState<string | null>(null)

  const downloadImage = () => {
    if (!canvasRef.current) return;

    const [downloadedFileName, mimeType] = generateDownloadFileNameAndMimeType(fileNameRef.current);

    const link = document.createElement("a");
    link.download = downloadedFileName;
    link.href = canvasRef.current.toDataURL(mimeType);
    link.click();
  };

  const generateDownloadFileNameAndMimeType = (originalName: string): [string, string] => {
    const sanitizedName = originalName.replace(/[<>:"/\\|?*]/g, '');
    const lastDotIndex = sanitizedName.lastIndexOf('.');

    if (lastDotIndex === -1) {
      return [`${sanitizedName}-watermarked`, "image/png"];
    }
    
    const nameWithoutExt = sanitizedName.substring(0, lastDotIndex);
    const extension = sanitizedName.substring(lastDotIndex);

    const dataUrl = generateMimeType(extension);

    return [`${nameWithoutExt}-watermarked${extension}`, dataUrl];
  }

  const generateMimeType = (extension: string): string => {
    const mimeTypeMap: Record<string, string> = {
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.webp': 'image/webp'
    };

    return mimeTypeMap[extension.toLowerCase()] || 'image/png';
  }

  return (
    <main className="flex flex-col">
      <Navbar className="px-48"/>
      <div className="flex flex-col items-center justify-center pt-8 pb-4">
        {!fileUrl && 
        <PlaceholderWatermark 
          onImageSelect={(file, previewUrl) => {
            setFileUrl(previewUrl)
            fileNameRef.current = file.name;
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
            onImageSelect={(file, previewUrl) => {
              setFileUrl(previewUrl)
              fileNameRef.current = file.name;
            }}
          />
        </div>
      </div>
    </main>
  );
}
