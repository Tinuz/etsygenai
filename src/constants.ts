/**
 * Application constants and configuration options.
 * Contains predefined options for:
 * - Scene/setting presets
 * - Style options
 * - Background choices
 * - Lighting presets
 */

export const SCENE_OPTIONS = [
  { value: 'lifestyle', label: 'Lifestyle', description: 'Product in everyday use' },
  { value: 'studio', label: 'Studio', description: 'Clean professional studio shot' },
  { value: 'flat-lay', label: 'Flat Lay', description: 'Top-down arrangement' },
  { value: 'outdoor', label: 'Outdoor', description: 'Natural outdoor setting' },
  { value: 'minimalist', label: 'Minimalist', description: 'Simple, clean composition' },
];

export const STYLE_OPTIONS = [
  { value: 'modern', label: 'Modern', description: 'Contemporary and sleek' },
  { value: 'rustic', label: 'Rustic', description: 'Warm and handcrafted feel' },
  { value: 'bohemian', label: 'Bohemian', description: 'Eclectic and artistic' },
  { value: 'scandinavian', label: 'Scandinavian', description: 'Clean and functional' },
  { value: 'vintage', label: 'Vintage', description: 'Retro charm' },
];

export const BACKGROUND_OPTIONS = [
  { value: 'white', label: 'White', description: 'Pure white background' },
  { value: 'neutral', label: 'Neutral', description: 'Soft beige or gray' },
  { value: 'wooden', label: 'Wooden', description: 'Natural wood surface' },
  { value: 'marble', label: 'Marble', description: 'Elegant marble texture' },
  { value: 'fabric', label: 'Fabric', description: 'Soft textile backdrop' },
];

export const LIGHTING_OPTIONS = [
  { value: 'natural', label: 'Natural', description: 'Soft daylight' },
  { value: 'studio', label: 'Studio', description: 'Professional studio lighting' },
  { value: 'golden-hour', label: 'Golden Hour', description: 'Warm sunset glow' },
  { value: 'dramatic', label: 'Dramatic', description: 'High contrast shadows' },
  { value: 'soft', label: 'Soft', description: 'Diffused, even lighting' },
];

export const DEFAULT_PHOTO_SETTINGS = {
  scene: 'lifestyle',
  style: 'modern',
  background: 'neutral',
  lighting: 'natural',
  customPrompt: '',
};

export const MAX_REFERENCE_IMAGES = 5;
