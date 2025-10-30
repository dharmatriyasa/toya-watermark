import { Button } from './ui/button';
import { useImageUpload } from '~/hooks/useUploadFile';

interface UploadImageProps {
  className: string | undefined;
  onImageSelect: (file: File, previewUrl: string) => void; 
}

export default function UploadImage({ className, onImageSelect }: UploadImageProps) {
  const {
    selectedImage,
    previewUrl,
    fileInputRef,
    error,
    handleImageChange,
    triggerFileSelect,
  } = useImageUpload({
    onImageSelect,
  })

  return (
    <div className={className}>
      <input 
        ref={fileInputRef}
        type="file" 
        accept='image/*'
        onChange={handleImageChange}
        className='hidden'
      />
      <Button className={className} onClick={triggerFileSelect}>
        Upload
      </Button>
    </div>
  )
}