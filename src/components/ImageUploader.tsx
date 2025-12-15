'use client'

/**
 * Image upload component with drag-and-drop support.
 * Features:
 * - Drag and drop file upload
 * - Click to browse files
 * - Image preview
 * - File validation
 * - Remove uploaded image
 */

import React, { useState, useCallback } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadedImage } from '../types';
import { generateId, createImagePreview, validateImageFile } from '../utils/imageUtils';

interface ImageUploaderProps {
  onImageUpload: (image: UploadedImage) => void;
  onImageRemove: () => void;
  currentImage: UploadedImage | null;
  type: 'product' | 'reference';
  label: string;
  description?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImageUpload,
  onImageRemove,
  currentImage,
  type,
  label,
  description,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && validateImageFile(file)) {
      const preview = createImagePreview(file);
      onImageUpload({
        id: generateId(),
        file,
        preview,
        type,
      });
    }
  }, [onImageUpload, type]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && validateImageFile(file)) {
      const preview = createImagePreview(file);
      onImageUpload({
        id: generateId(),
        file,
        preview,
        type,
      });
    }
  }, [onImageUpload, type]);

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-foreground mb-2">
        {label}
      </label>
      {description && (
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
      )}
      
      <AnimatePresence mode="wait">
        {currentImage ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative aspect-square rounded-xl overflow-hidden border border-border bg-muted"
          >
            <img
              src={currentImage.preview}
              alt="Uploaded product"
              className="w-full h-full object-cover"
            />
            <button
              onClick={onImageRemove}
              className="absolute top-3 right-3 w-8 h-8 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              relative aspect-square rounded-xl border-2 border-dashed transition-all duration-200 cursor-pointer
              ${isDragging 
                ? 'border-primary bg-primary/5' 
                : 'border-border hover:border-primary/50 hover:bg-muted/50'
              }
            `}
          >
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <div className={`
                w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors
                ${isDragging ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}
              `}>
                {isDragging ? (
                  <ImageIcon className="w-8 h-8" />
                ) : (
                  <Upload className="w-8 h-8" />
                )}
              </div>
              <p className="text-sm font-medium text-foreground mb-1">
                {isDragging ? 'Drop image here' : 'Drag & drop or click to upload'}
              </p>
              <p className="text-xs text-muted-foreground">
                JPG, PNG, WebP up to 10MB
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
