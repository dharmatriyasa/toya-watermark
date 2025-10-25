import { useRef, useState } from "react";
import UploadImage from "~/components/UploadImage";
import WatermarkedImage from "~/components/WatermarkedImage";

export function Welcome() {
  const [fileUrl, setFileUrl] = useState<string | null>(null)
  return (
    console.log(`Dharma ganteng Welcome ${fileUrl}`),
    <main className="flex flex-col items-center justify-center pt-16 pb-4">
      {fileUrl && 
      <WatermarkedImage 
        imageUrl={fileUrl}
        watermarkText="Sample Watermark"
      />
      }
      <UploadImage 
        onImageSelect={(file, previewUrl) => {
          setFileUrl(previewUrl)
          console.log("Selected file:", file);
          console.log("Preview URL:", previewUrl);
        }}
      />
    </main>
  );
}
