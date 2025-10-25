import { useState, type ChangeEvent } from 'react';
import { Button } from './ui/button';

interface UploadImageProps {
  onImageSelect: (file: File, previewUrl: string) => void; 
}

export default function UploadImage({ onImageSelect }: UploadImageProps) {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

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

  return (
    <div>
      <input 
        type="file" 
        accept='image/*'
        onChange={handleImageChange}
      />
      <Button title='Upload'></Button>
    </div>
  )
}