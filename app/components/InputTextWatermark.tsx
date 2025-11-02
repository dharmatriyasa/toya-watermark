import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface InputTextWatermarkProps {
  className: string | undefined;
  onTextSubmitted: (text: string) => void; 
}

export default function InputTextWatermark({ className, onTextSubmitted }: InputTextWatermarkProps) {
  const inputText = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    const value = inputText.current?.value ?? "";
    if (value.trim() === "") return;
    onTextSubmitted(value);
  };
  return (
    <div className={className}>
      <Input 
        ref={inputText}
        type="text"
        placeholder="Input your mark here..."
      />
      <div className="px-4"></div>
      <Button onClick={handleClick}>
        Submit
      </Button>
    </div>
  )  
}