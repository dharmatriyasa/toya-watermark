import { useCallback, useRef, useState, } from "react";

interface UseImageUploadOptions {
  onImageSelect?: (file: File, previewUrl: string) => void;
}

export function useImageUpload({ 
  onImageSelect 
}: UseImageUploadOptions = {}) {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = useCallback((file: File): string | null => {
    const fileType = file.type.toLowerCase();
    
    if (!fileType.startsWith('image/')) {
      return 'Please upload an image file.';
    }    
    return null;
  }, []);

  const handleImageChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0]
  
      if (!selectedFile) return;

      setError(null);

      const validationError = validateFile(selectedFile);
      if (validationError) {
        setError(validationError);
        return;
      }

      try {
        if (previewUrl) {
          URL.revokeObjectURL(previewUrl);
        }

        setSelectedImage(selectedFile)
        const updatedPreviewUrl = URL.createObjectURL(selectedFile);
        setPreviewUrl(updatedPreviewUrl)
    
        onImageSelect?.(selectedFile, updatedPreviewUrl)
      } catch {
        setError("Failed to process the image.");
      }
    }, [previewUrl, onImageSelect]);

  const triggerFileSelect = useCallback(() => {
    fileInputRef.current?.click();
  }, []);
    
  return {
    selectedImage,
    previewUrl,
    fileInputRef,
    error,
    handleImageChange,
    triggerFileSelect,
  }
}