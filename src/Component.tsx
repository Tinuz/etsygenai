'use client'

/**
 * Main application component
 * Orchestrates the flow: Upload -> Settings -> Generation -> Result
 */
import React, { useState } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { ReferenceUpload } from './components/ReferenceUpload';
import { SettingsForm } from './components/SettingsForm';
import { ListingResult } from './components/ListingResult';
import { APIKeyModal } from './components/APIKeyModal';
import { generateListingText, generateImages } from './services/ai';
import { AppState, ListingResult as ListingResultType } from './types';
import { Settings, Sparkles, Store, Eye } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export function EtsyListingGenerator() {
  const [state, setState] = useState<AppState>({
    step: 'upload',
    productImage: null,
    referenceImages: [],
    photoSettings: '',
    apiKeyOpenRouter: '',
    apiKeyFal: '',
    result: null
  });

  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDemo = () => {
    setState(prev => ({
      ...prev,
      step: 'result',
      result: {
        title: "Handcrafted Ceramic Mug - Artisan Coffee Cup - Speckled Glaze Pottery - Modern Farmhouse Kitchen Decor - Unique Gift for Coffee Lover",
        description: "Elevate your morning ritual with this stunning handcrafted ceramic mug. Each piece is thrown on the potter's wheel and finished with our signature speckled white glaze that breaks beautifully over the toasted clay body.\n\n✨ FEATURES:\n- Capacity: Approx. 12 oz (350ml)\n- Material: High-fire stoneware clay\n- Glaze: Food-safe, lead-free speckled white\n- Dishwasher and microwave safe (though hand washing is recommended to prolong life)\n\n🌿 ARTISAN CRAFTSMANSHIP:\nDue to the handmade nature of this item, slight variations in size, shape, and glaze finish are to be expected and celebrated. No two mugs are exactly alike, making yours truly one-of-a-kind.\n\n🎁 PERFECT GIFT:\nArrives carefully packaged in eco-friendly materials, ready for gifting. Ideal for housewarmings, birthdays, or treating yourself to a little everyday luxury.",
        tags: ["ceramic mug", "coffee lover gift", "handmade pottery", "speckled glaze", "farmhouse decor", "artisan cup", "tea mug", "stoneware", "unique kitchenware", "minimalist design", "rustic home", "pottery gift", "modern ceramics"],
        price: 34.00,
        currency: "EUR",
        images: [
          { url: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", seed: 101 },
          { url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", seed: 102 },
          { url: "https://images.unsplash.com/photo-1536939459926-301728717817?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", seed: 103 }
        ]
      }
    }));
  };

  const handleGenerate = async () => {
    // Check if keys are present (or if we want to allow mock mode without keys)
    // For this demo, let's open modal if keys are missing
    if (!state.apiKeyOpenRouter && !state.apiKeyFal) {
       setIsKeyModalOpen(true);
       return;
    }

    setIsGenerating(true);
    setState(prev => ({ ...prev, step: 'generating' }));

    try {
      // 1. Generate Text
      const textData = await generateListingText(
        state.apiKeyOpenRouter,
        "User uploaded product image", // We'd ideally describe the image here
        state.photoSettings
      );

      // 2. Generate Images
      // Only call if we have an image to work with
      let generatedImages = [];
      if (state.productImage) {
        generatedImages = await generateImages(
          state.apiKeyFal,
          state.productImage,
          state.photoSettings,
          state.referenceImages
        );
      }

      const result: ListingResultType = {
        ...textData,
        images: generatedImages
      };

      setState(prev => ({
        ...prev,
        step: 'result',
        result
      }));

    } catch (error) {
      console.error("Generation failed:", error);
      alert("Something went wrong during generation. Check console for details.");
      setState(prev => ({ ...prev, step: 'settings' })); // Go back
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setState(prev => ({
      ...prev,
      step: 'upload',
      productImage: null,
      referenceImages: [],
      photoSettings: '',
      result: null
    }));
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background">
        <div className="max-w-[850px] mx-auto h-16 flex items-center justify-between px-8">
          <div className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
             <div className="p-2 bg-primary rounded-lg text-primary-foreground">
               <Store className="w-4 h-4" />
             </div>
             <span className="text-foreground">EtsyGen<span className="text-foreground">.ai</span></span>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleDemo}
              className="hidden sm:flex px-3 py-1.5 text-xs font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md transition-colors items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              View Demo
            </button>

            <button
              onClick={() => setIsKeyModalOpen(true)}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              title="API Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="w-full px-6 py-8">
        <div className="max-w-[1200px] mx-auto">
          {/* Progress Steps */}
          {state.step !== 'result' && (
            <div className="mb-6 ml-[180px] flex items-center gap-2 text-sm text-muted-foreground">
               <span className={clsx(state.step === 'upload' ? "text-foreground font-medium" : "")}>1. Upload</span>
               <span className="opacity-30">/</span>
               <span className={clsx(state.step === 'settings' || state.step === 'generating' ? "text-foreground font-medium" : "")}>2. Configure</span>
            </div>
          )}

          {/* Three Column Layout: Empty Space | Main Content | Sidebar */}
          <div className="flex gap-6">
          
          {/* Empty Left Space */}
          <div className={clsx(
            "flex-shrink-0",
            state.step === 'result' ? "w-0" : "w-[180px] hidden lg:block"
          )}></div>
          
          {/* Main Content - Middle */}
          <div className={clsx(
            "flex-1",
            state.step === 'result' ? "max-w-full" : "max-w-[580px]"
          )}>
             
             {/* View: Upload & Settings (Combined for smoother flow, or separated) */}
             {(state.step === 'upload' || state.step === 'settings') && (
               <div className="space-y-6 bg-card rounded-lg border border-border p-6">
                  
                  <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground">Product Details</h2>
                    <ImageUpload 
                      image={state.productImage} 
                      onImageChange={(file) => setState(prev => ({ ...prev, productImage: file }))} 
                    />
                  </section>

                  <section className="space-y-4 pt-6 border-t border-border">
                    <h2 className="text-lg font-medium text-foreground">Style Reference</h2>
                    <ReferenceUpload 
                      images={state.referenceImages} 
                      onImagesChange={(files) => setState(prev => ({ ...prev, referenceImages: files }))} 
                    />
                  </section>
                  
                  <section className="space-y-4 pt-6 border-t border-border">
                    <SettingsForm 
                      photoSettings={state.photoSettings}
                      onSettingsChange={(val) => setState(prev => ({ ...prev, photoSettings: val }))}
                      onSubmit={handleGenerate}
                      isGenerating={isGenerating}
                      canSubmit={!!state.productImage}
                    />
                  </section>
               </div>
             )}

             {/* View: Generating Loading State */}
             {state.step === 'generating' && (
               <div className="flex flex-col items-center justify-center py-20 bg-card rounded-lg border border-border text-center space-y-6">
                 <div className="relative">
                   <div className="w-16 h-16 rounded-full border-4 border-muted border-t-primary animate-spin" />
                   <Sparkles className="w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary animate-pulse" />
                 </div>
                 <div className="space-y-2">
                   <h3 className="text-xl font-medium text-foreground">Crafting your listing...</h3>
                   <p className="text-muted-foreground max-w-sm mx-auto">
                     Analyzing image, generating SEO tags, writing description, and rendering studio photos.
                   </p>
                 </div>
               </div>
             )}

             {/* View: Result */}
             {state.step === 'result' && state.result && (
               <ListingResult 
                 result={state.result} 
                 onReset={handleReset} 
               />
             )}
          </div>

          {/* Sidebar - Right Side - Only show during upload/settings */}
          {state.step !== 'result' && state.step !== 'generating' && (
            <div className="hidden lg:block w-[280px] flex-shrink-0">
              <div className="sticky top-24">
                <div className="p-5 rounded-lg bg-card border border-border">
                  <h3 className="text-sm font-semibold text-foreground mb-3">How it works</h3>
                  <ul className="space-y-3 text-xs text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-background border border-border flex items-center justify-center font-medium text-foreground text-[10px]">1</span>
                      <span>Upload a raw photo of your product</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-background border border-border flex items-center justify-center font-medium text-foreground text-[10px]">2</span>
                      <span>Describe the style or add references</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-background border border-border flex items-center justify-center font-medium text-foreground text-[10px]">3</span>
                      <span>Get your complete Etsy listing</span>
                    </li>
                  </ul>

                  <div className="mt-4 pt-4 border-t border-border">
                    <button 
                      onClick={handleDemo}
                      className="w-full py-2 text-xs font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3 h-3" />
                      Demo
                    </button>
                    <p className="text-[10px] text-muted-foreground text-center mt-3">
                      Powered by OpenRouter & Fal.ai
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          </div>
        </div>
      </main>

      <APIKeyModal 
        isOpen={isKeyModalOpen} 
        onClose={() => setIsKeyModalOpen(false)}
        onSave={(keys) => setState(prev => ({ 
           ...prev, 
           apiKeyOpenRouter: keys.openRouter, 
           apiKeyFal: keys.fal 
        }))}
        initialKeys={{ 
           openRouter: state.apiKeyOpenRouter, 
           fal: state.apiKeyFal 
        }}
      />
    </div>
  );
}
