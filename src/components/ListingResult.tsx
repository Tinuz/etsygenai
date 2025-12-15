'use client'

/**
 * Displays the generated listing results
 * Includes formatted text fields and image gallery
 */
import React from 'react';
import { ListingResult as ListingResultType } from '../types';
import { Copy, Tag, DollarSign, FileText, Share2, Download } from 'lucide-react';

interface ListingResultProps {
  result: ListingResultType;
  onReset: () => void;
}

export function ListingResult({ result, onReset }: ListingResultProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add toast here
  };

  return (
    <div className="space-y-6">
      
      {/* Images Section */}
      <section className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          Generated Photos
          <span className="text-xs font-normal text-muted-foreground bg-secondary px-2.5 py-0.5 rounded-full">
            {result.images.length} photos
          </span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {result.images.map((img, idx) => (
            <div key={idx} className="group relative aspect-square rounded-lg overflow-hidden bg-muted border border-border">
              <img 
                src={img.url} 
                alt={`Generated product view ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button className="p-2 bg-white/20 backdrop-blur text-white rounded-full hover:bg-white/30 transition-colors">
                    <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Text Details Section */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6 bg-card rounded-lg border border-border p-6">
          {/* Title */}
          <div className="space-y-2">
             <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <FileText className="w-4 h-4" /> Title
                </label>
                <button 
                  onClick={() => copyToClipboard(result.title)}
                  className="text-xs text-primary hover:underline flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" /> Copy
                </button>
             </div>
             <div className="p-3 bg-muted rounded-md border border-border text-foreground font-medium">
               {result.title}
             </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
             <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <FileText className="w-4 h-4" /> Description
                </label>
                <button 
                  onClick={() => copyToClipboard(result.description)}
                  className="text-xs text-primary hover:underline flex items-center gap-1"
                >
                   <Copy className="w-3 h-3" /> Copy
                </button>
             </div>
             <div className="p-4 bg-muted rounded-md border border-border text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed max-h-[300px] overflow-y-auto">
               {result.description}
             </div>
          </div>
        </div>

        <div className="space-y-6 bg-card rounded-lg border border-border p-6">
          {/* Price */}
          <div className="space-y-2">
             <label className="text-sm font-medium text-foreground flex items-center gap-2">
               <DollarSign className="w-4 h-4" /> Suggested Price
             </label>
             <div className="p-3 bg-muted rounded-md border border-border text-2xl font-bold text-foreground">
               {result.currency} {result.price.toFixed(2)}
             </div>
          </div>

          {/* Tags */}
          <div className="space-y-2">
             <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Tag className="w-4 h-4" /> Tags ({result.tags.length})
                </label>
                <button 
                   onClick={() => copyToClipboard(result.tags.join(', '))}
                   className="text-xs text-primary hover:underline flex items-center gap-1"
                >
                   <Copy className="w-3 h-3" /> Copy All
                </button>
             </div>
             <div className="flex flex-wrap gap-2">
               {result.tags.map(tag => (
                 <span key={tag} className="px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium border border-border">
                   {tag}
                 </span>
               ))}
             </div>
          </div>
          
          <div className="pt-4 border-t border-border">
            <button 
              onClick={onReset}
              className="w-full py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition-colors"
            >
              Create New Listing
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
