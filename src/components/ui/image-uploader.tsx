"use client";

import { useState } from "react";
import { Upload, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ImageUploaderProps {
  value?: string[];
  maxFiles?: number;
  onChange: (files: string[]) => void;
  accept?: string;
}

export function ImageUploader({
  value = [],
  maxFiles = 8,
  onChange,
  accept = "image/*",
}: ImageUploaderProps) {
  const [files, setFiles] = useState<string[]>(value || []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList) return;

    const newFiles: string[] = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (!file) return
      if (!file.type.match(accept)) continue;
      if (files.length + newFiles.length >= maxFiles) break;
      const data = new FormData();
      data.append('image', file);
      const imgbbApi = `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`
      const response = await fetch(imgbbApi,{
        method : 'POST',
        body : data
      })
      const uploadImg = await response.json()
      console.log(uploadImg);
      // const dataUrl = await fileToDataUrl(file);
      newFiles.push(uploadImg.data.display_url);
    }

    const updated = [...files, ...newFiles];
    console.log(updated);
    setFiles(updated);
    onChange(updated);
    e.target.value = "";
  };

  function fileToDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onChange(updated);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {files.map((file, index) => (
          <div key={index} className="relative group">
            <img src={file} className="w-full h-48 object-cover rounded-lg" alt="listing" />
            <button
              onClick={() => removeFile(index)}
              className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-red-500 flex items-center justify-center text-white text-xs"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        ))}
        {files.length < maxFiles && (
          <div
            className="relative aspect-square w-full rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center hover:border-gray-400 hover:bg-gray-50 cursor-pointer group"
          >
            <Upload className="h-6 w-6 text-gray-400 group-hover:text-gray-600" />
            <input
              type="file"
              accept={accept}
              multiple
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileChange}
            />
          </div>
        )}
      </div>
    </div>
  );
}