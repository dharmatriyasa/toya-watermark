import { useRef, useState, type ChangeEvent } from 'react';
import { Button } from './ui/button';

interface UploadImageProps {
  className: string | undefined;
  onImageSelect: (file: File, previewUrl: string) => void; 
}

export default function UploadImage({ className, onImageSelect }: UploadImageProps) {
  const [_, setImage] = useState<File | null>(null);
  const [__, setPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);


  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      alert("Please upload an image file.");
      return;
    }

    setImage(selectedFile)
    const previewUrl = URL.createObjectURL(selectedFile);
    setPreview(previewUrl)

    onImageSelect(selectedFile, previewUrl)
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={className}>
      <input 
        ref={fileInputRef}
        type="file" 
        accept='image/*'
        onChange={handleImageChange}
        className='hidden'
      />
      <Button className={className} onClick={handleButtonClick}>
        Upload
      </Button>
    </div>
  )
}