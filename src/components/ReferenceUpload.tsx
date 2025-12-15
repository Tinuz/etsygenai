'use client'

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Plus, X } from 'lucide-react';
import { clsx } from 'clsx';

interface ReferenceUploadProps {
  images: File[];
  onImagesChange: (files: File[]) => void;
  maxFiles?: number;
}

export function ReferenceUpload({ images, onImagesChange, maxFiles = 6 }: ReferenceUploadProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    // Calculate how many new files we can add
    const remainingSlots = maxFiles - images.length;
    
    if (remainingSlots <= 0) return;

    const newFiles = acceptedFiles.slice(0, remainingSlots);
    onImagesChange([...images, ...newFiles]);
  }, [images, onImagesChange, maxFiles]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    multiple: true,
    disabled: images.length >= maxFiles,
    noClick: true // We handle click manually on individual boxes
  });

  const removeImage = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const newImages = [...images];
    newImages.splice(index, 1);
    onImagesChange(newImages);
  };

  // Create an array of fixed size (maxFiles) to render the grid slots
  const slots = Array.from({ length: maxFiles });

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <label className="block text-sm font-medium text-foreground">
          Reference Photos
          <span className="text-muted-foreground font-normal ml-1.5">
            (Optional: Add up to {maxFiles} photos)
          </span>
        </label>
        <span className="text-xs text-muted-foreground font-medium">
          {images.length}/{maxFiles}
        </span>
      </div>
      
      <div 
        {...getRootProps()} 
        className="grid grid-cols-2 md:grid-cols-3 gap-4 outline-none"
      >
        <input {...getInputProps()} />
        
        {slots.map((_, index) => {
          const image = images[index];
          
          if (image) {
            return (
              <div 
                key={`filled-${index}`} 
                className="relative aspect-square rounded-lg border border-border overflow-hidden group bg-card"
                onClick={(e) => e.stopPropagation()} // Prevent opening file dialog when clicking image
              >
                <img 
                  src={URL.createObjectURL(image)} 
                  alt={`Ref ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <button
                  onClick={(e) => removeImage(index, e)}
                  className="absolute top-1.5 right-1.5 p-1 bg-background/90 backdrop-blur-sm rounded-full shadow-md hover:bg-destructive hover:text-destructive-foreground transition-colors opacity-0 group-hover:opacity-100"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          } else {
            return (
              <div
                key={`empty-${index}`}
                onClick={open}
                className={clsx(
                  "aspect-square rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors",
                  isDragActive ? "border-primary bg-muted" : "border-border bg-muted hover:bg-muted/60 hover:border-primary/50"
                )}
              >
                <Plus className="w-5 h-5 text-muted-foreground mb-1" />
                <span className="text-xs text-muted-foreground font-medium">Add Ref</span>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}