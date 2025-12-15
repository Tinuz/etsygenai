/**
 * API service for OpenRouter and Fal.ai integrations.
 * Handles:
 * - Text generation via OpenRouter (listing title, tags, description, price)
 * - Image generation/editing via Fal.ai (nano-banana-pro/edit model)
 * - API key retrieval from environment variables
 */

import { PhotoSettings, GeneratedListing } from '../types';
import { fileToBase64 } from './imageUtils';

const getOpenRouterKey = (): string => {
  return (window as any).ENV_OPENROUTER_API_KEY || '';
};

const getFalAiKey = (): string => {
  return (window as any).ENV_FAL_API_KEY || '';
};

export const generateListingText = async (
  productImageBase64: string,
  referenceImagesBase64: string[],
  settings: PhotoSettings
): Promise<Omit<GeneratedListing, 'generatedImages'>> => {
  const openRouterKey = getOpenRouterKey();
  
  if (!openRouterKey) {
    // Return mock data for demo purposes
    return generateMockListingText();
  }

  const prompt = buildTextPrompt(settings);
  
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openRouterKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
      },
      body: JSON.stringify({
        model: 'anthropic/claude-3.5-sonnet',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: { url: productImageBase64 }
              },
              {
                type: 'text',
                text: prompt
              }
            ]
          }
        ],
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      throw new Error('OpenRouter API request failed');
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    return parseListingResponse(content);
  } catch (error) {
    console.error('OpenRouter API error:', error);
    return generateMockListingText();
  }
};

export const generateProductImages = async (
  productImageBase64: string,
  referenceImagesBase64: string[],
  settings: PhotoSettings,
  count: number = 3
): Promise<string[]> => {
  const falKey = getFalAiKey();
  
  if (!falKey) {
    // Return placeholder images for demo
    return generatePlaceholderImages(count);
  }

  const imagePromises = Array(count).fill(null).map(async (_, index) => {
    const prompt = buildImagePrompt(settings, index);
    
    try {
      const response = await fetch('https://fal.run/fal-ai/nano-banana-pro/edit', {
        method: 'POST',
        headers: {
          'Authorization': `Key ${falKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image_url: productImageBase64,
          prompt: prompt,
          num_inference_steps: 28,
          guidance_scale: 7.5,
        }),
      });

      if (!response.ok) {
        throw new Error('Fal.ai API request failed');
      }

      const data = await response.json();
      return data.images[0].url;
    } catch (error) {
      console.error('Fal.ai API error:', error);
      return generatePlaceholderImages(1)[0];
    }
  });

  return Promise.all(imagePromises);
};

const buildTextPrompt = (settings: PhotoSettings): string => {
  return `You are an expert Etsy seller. Analyze this product image and create a compelling Etsy listing.

Photo settings for context:
- Scene: ${settings.scene}
- Style: ${settings.style}
- Background: ${settings.background}
- Lighting: ${settings.lighting}
${settings.customPrompt ? `- Additional notes: ${settings.customPrompt}` : ''}

Please provide the following in JSON format:
{
  "title": "A catchy, SEO-optimized title (max 140 characters)",
  "tags": ["array of 13 relevant Etsy tags"],
  "description": "A detailed, engaging product description (2-3 paragraphs)",
  "priceIndication": {
    "low": number (suggested minimum price in EUR),
    "high": number (suggested maximum price in EUR),
    "currency": "EUR"
  }
}

Focus on highlighting unique selling points, materials, craftsmanship, and potential uses.`;
};

const buildImagePrompt = (settings: PhotoSettings, variation: number): string => {
  const variations = ['main hero shot', 'lifestyle context shot', 'detail close-up shot'];
  
  return `Professional Etsy product photography, ${variations[variation]}, ${settings.scene} setting, ${settings.style} aesthetic, ${settings.background} background, ${settings.lighting} lighting, high quality, commercial photography, e-commerce ready${settings.customPrompt ? `, ${settings.customPrompt}` : ''}`;
};

const parseListingResponse = (content: string): Omit<GeneratedListing, 'generatedImages'> => {
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        title: parsed.title || 'Handcrafted Artisan Product',
        tags: parsed.tags || ['handmade', 'unique', 'gift', 'artisan'],
        description: parsed.description || 'A beautiful handcrafted item.',
        priceIndication: parsed.priceIndication || { low: 25, high: 45, currency: 'EUR' },
      };
    }
  } catch (error) {
    console.error('Failed to parse listing response:', error);
  }
  
  return generateMockListingText();
};

const generateMockListingText = (): Omit<GeneratedListing, 'generatedImages'> => ({
  title: 'Handcrafted Artisan Product - Unique Gift Idea - Home Decor',
  tags: [
    'handmade',
    'unique gift',
    'home decor',
    'artisan',
    'handcrafted',
    'gift for her',
    'gift for him',
    'special occasion',
    'sustainable',
    'eco-friendly',
    'modern design',
    'minimalist',
    'premium quality'
  ],
  description: `Discover this beautifully handcrafted piece that brings warmth and character to any space. Each item is carefully made with attention to detail and quality craftsmanship.

Perfect for gift-giving or treating yourself, this versatile piece complements both modern and traditional interiors. The premium materials ensure lasting beauty and durability.

• Handmade with care and precision
• Premium quality materials
• Perfect for gifting
• Adds character to any room`,
  priceIndication: {
    low: 29,
    high: 59,
    currency: 'EUR'
  }
});

const generatePlaceholderImages = (count: number): string[] => {
  const placeholders = [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&h=800&fit=crop',
  ];
  return placeholders.slice(0, count);
};
