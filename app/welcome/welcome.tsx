import { useRef, useState } from "react";
import InputTextWatermark from "~/components/InputTextWatermark";
import Navbar from "~/components/Navbar";
import PlaceholderWatermark from "~/components/PlaceholderWatermark";
import RoundedCard from "~/components/RoundedCard";
import { Button } from "~/components/ui/button";
import UploadImage from "~/components/UploadImage";
import WatermarkedImage from "~/components/WatermarkedImage";

export function Welcome() {
  return (
    <main className="flex flex-col">
      <Navbar className="md:px-48 px-8"/>
      <WatermarkSection />
      <div id="about" className="flex flex-col justify-center items-center md:h-screen">
        <div className="flex flex-col justify-center items-center md:mx-72 mx-8">
          <h1 className="text-2xl font-bold">Toya</h1>
          <div className="my-4"></div>
          <p className="md:text-lg text-md text-center italic">
            Toya is a easy, fast, and secure platform for watermarking your images. You can mark your ID, driver license, and more. The watermarking process happens entirely in your browser for maximum privacy and security. We don't save any uploaded images - we respect your privacy.
          </p>
        </div>
        <div className="py-8"></div>
        <div className="flex flex-col md:flex-row justify-center items-center mx-32 text-center">
          <RoundedCard 
            title="1. Easy"
            description="Upload your image, add your text, and download instantly."
          />
          <div className="md:mx-4 my-4"></div>
          <RoundedCard 
            title="2. Fast"
            description="Lightning-fast processing with no delays or waiting."
          />
          <div className="md:mx-4 my-4"></div>
          <RoundedCard 
            title="3. Secure"
            description="All processing happens locally in your browser. We never see your images."
          />
          <div className="md:my-0 my-4"></div>
        </div>
      </div>
      <footer id="contact" className="h-[13vh] md:h-[20vh] flex flex-col justify-center items-center bg-neutral-900">
        <h1 className="text-white font-bold italic">toya watermark</h1>
        <div className="my-1"></div>
        <div className="flex flex-row justify-center items-center">
          <a href="https://x.com/_beautifulcode" className="text-white italic text-sm">x</a>
          <div className="mx-2"></div>
          <a href="https://www.tiktok.com/@beautifulcode_" className="text-white italic text-sm">tiktok</a>
          <div className="mx-2"></div>
          <a href="https://github.com/dharmatriyasa/toya-watermark" className="text-white italic text-sm">github</a>
        </div>
        <div className="my-2"></div>
        <p className="text-white italic text-xs">© 2025 Toya. All rights reserved.</p>
      </footer>
    </main>
  );
}

function WatermarkSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileNameRef = useRef<string>("");
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [textWatermark, setTextWatermark] = useState<string | null>(null);

  const generateMimeType = (extension: string): string => {
    const mimeTypeMap: Record<string, string> = {
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.webp': 'image/webp'
    };

    return mimeTypeMap[extension.toLowerCase()] || 'image/png';
  };

  const generateDownloadFileNameAndMimeType = (originalName: string): [string, string] => {
    const sanitizedName = originalName.replace(/[<>:"/\\|?*]/g, '');
    const lastDotIndex = sanitizedName.lastIndexOf('.');

    if (lastDotIndex === -1) {
      return [`${sanitizedName}-watermarked`, "image/png"];
    }

    const nameWithoutExt = sanitizedName.substring(0, lastDotIndex);
    const extension = sanitizedName.substring(lastDotIndex);
    const mimeType = generateMimeType(extension);

    return [`${nameWithoutExt}-watermarked${extension}`, mimeType];
  };

  const downloadImage = () => {
    if (!canvasRef.current) return;

    const [downloadedFileName, mimeType] = generateDownloadFileNameAndMimeType(fileNameRef.current);
    
    const link = document.createElement("a");
    link.download = downloadedFileName;
    link.href = canvasRef.current.toDataURL(mimeType);
    link.click();
  };

  const handleImageSelect = (file: File, previewUrl: string) => {
    setFileUrl(previewUrl);
    fileNameRef.current = file.name;
  };

  const handleTextSubmit = (text: string) => {
    setTextWatermark(text);
  };

  return (
    <div className="flex flex-col items-center md:justify-center justify-start pt-8 pb-4 md:h-[90vh] h-screen">
      {!fileUrl && (
        <PlaceholderWatermark onImageSelect={handleImageSelect} />
      )}
      
      {fileUrl && (
        <WatermarkedImage 
          globalCanvasRef={canvasRef}
          imageUrl={fileUrl}
          watermarkText={textWatermark ?? "Sample Watermark"}
        />
      )}
      
      <div className="py-2"></div>
      
      <InputTextWatermark 
        className="md:w-3xl w-[80vw] flex flex-row justify-center items-center"
        onTextSubmitted={handleTextSubmit}
      />
      
      <div className="py-2"></div>
      
      <div className="md:w-3xl w-[80vw] flex flex-row justify-center items-center">
        <Button className="flex-1" onClick={downloadImage}>
          Download
        </Button>
        <div className="px-4"></div>
        <UploadImage className="flex flex-1" onImageSelect={handleImageSelect} />
      </div>
    </div>
  );
}
