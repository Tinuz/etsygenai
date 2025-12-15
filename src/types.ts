/**
 * Type definitions for the application
 */

export interface ListingData {
  title: string;
  description: string;
  tags: string[];
  price: number;
  currency: string;
}

export interface GeneratedImage {
  url: string;
  seed: number;
}

export interface ListingResult extends ListingData {
  images: GeneratedImage[];
}

export interface AppState {
  step: 'upload' | 'settings' | 'generating' | 'result';
  productImage: File | null;
  referenceImages: File[];
  photoSettings: string;
  apiKeyOpenRouter: string;
  apiKeyFal: string;
  result: ListingResult | null;
}
