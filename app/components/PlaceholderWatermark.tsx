import { useImageUpload } from "~/hooks/useUploadFile";

interface PlaceholderWatermarkProps {
  onImageSelect: (file: File, previewUrl: string) => void; 
}

export default function PlaceholderWatermark({ onImageSelect }: PlaceholderWatermarkProps) {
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
    <div 
      className='md:w-3xl w-[80vw] flex justify-center items-center h-[75vh] border border-gray-200 shadow-sm rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors'
      onClick={triggerFileSelect}
    >
      <input 
        ref={fileInputRef}
        type="file" 
        accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
        onChange={handleImageChange}
        className="hidden"
      />
      <h2 className="text-sm text-gray-400">Upload Image Here...</h2>
    </div>
  );
}
