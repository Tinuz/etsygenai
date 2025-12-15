'use client'

/**
 * Component for uploading the main product image
 * Uses react-dropzone for drag and drop functionality
 */
import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

interface ImageUploadProps {
  image: File | null;
  onImageChange: (file: File | null) => void;
}

export function ImageUpload({ image, onImageChange }: ImageUploadProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onImageChange(acceptedFiles[0]);
    }
  }, [onImageChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    maxFiles: 1,
    multiple: false
  });

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageChange(null);
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-foreground mb-2">
        Product Photo
        <span className="text-muted-foreground font-normal ml-1.5">
          (Upload your raw product shot)
        </span>
      </label>
      
      <div
        {...getRootProps()}
        className={clsx(
          "relative border-2 border-dashed rounded-lg p-8 transition-all duration-200 cursor-pointer min-h-[240px] flex items-center justify-center overflow-hidden",
          isDragActive ? "border-primary bg-muted scale-[1.01]" : "border-border hover:border-primary/50 bg-muted",
          image ? "border-solid border-border p-0 bg-card" : ""
        )}
      >
        <input {...getInputProps()} />
        
        {image ? (
          <div className="relative w-full h-full flex items-center justify-center bg-background min-h-[240px]">
            <img 
              src={URL.createObjectURL(image)} 
              alt="Preview" 
              className="max-h-[240px] w-auto object-contain rounded"
            />
            <button
              onClick={removeImage}
              className="absolute top-2 right-2 p-1.5 bg-background/90 backdrop-blur-sm rounded-full shadow-md hover:bg-destructive hover:text-destructive-foreground transition-colors border border-border"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="absolute bottom-2 left-2 px-3 py-1.5 bg-background/90 backdrop-blur-sm rounded-md text-xs font-medium border border-border shadow-sm truncate max-w-[200px]">
              {image.name}
            </div>
          </div>
        ) : (
          <div className="text-center space-y-3 pointer-events-none">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
               <Upload className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                SVG, PNG, JPG or GIF (max. 800x400px)
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
