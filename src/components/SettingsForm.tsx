'use client'

/**
 * Component for user to specify photo settings and style
 */
import React from 'react';
import { Settings2, Wand2 } from 'lucide-react';

interface SettingsFormProps {
  photoSettings: string;
  onSettingsChange: (settings: string) => void;
  onSubmit: () => void;
  isGenerating: boolean;
  canSubmit: boolean;
}

export function SettingsForm({ 
  photoSettings, 
  onSettingsChange, 
  onSubmit, 
  isGenerating,
  canSubmit 
}: SettingsFormProps) {
  
  const presets = [
    "Minimalist white background with soft shadows",
    "Rustic wooden table with warm sunlight",
    "Modern marble countertop with lifestyle props",
    "Nature setting with leaves and stones"
  ];

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2 flex items-center gap-2">
          <Settings2 className="w-4 h-4" />
          Photo Setting & Style
        </label>
        <p className="text-sm text-muted-foreground mb-3">
          Describe the background and atmosphere you want for your product photos.
        </p>
        
        <textarea
          value={photoSettings}
          onChange={(e) => onSettingsChange(e.target.value)}
          placeholder="E.g., On a rustic wooden table with morning sunlight, cozy atmosphere..."
          className="w-full min-h-[100px] p-3 rounded-md border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
        />
        
        <div className="mt-3 flex flex-wrap gap-2">
          {presets.map((preset) => (
            <button
              key={preset}
              onClick={() => onSettingsChange(preset)}
              className="text-xs px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors border border-border"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={!canSubmit || isGenerating}
        className="w-full h-11 rounded-lg bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
      >
        {isGenerating ? (
          <>
            <Wand2 className="w-4 h-4 animate-spin" />
            Generating Listing...
          </>
        ) : (
          <>
            <Wand2 className="w-4 h-4" />
            Generate Etsy Listing
          </>
        )}
      </button>
    </div>
  );
}
