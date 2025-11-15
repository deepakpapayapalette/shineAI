
import { ImageStylePreset } from './types';

export const IMAGE_STYLE_PRESETS: ImageStylePreset[] = [
  {
    id: 'realistic',
    name: 'Realistic',
    promptSuffix: 'photorealistic, 8k, ultra hd, cinematic lighting, sharp focus',
    imageUrl: 'https://picsum.photos/seed/realistic/300/200',
  },
  {
    id: 'anime',
    name: 'Anime',
    promptSuffix: 'anime style, vibrant colors, detailed illustration, by studio ghibli',
    imageUrl: 'https://picsum.photos/seed/anime/300/200',
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    promptSuffix: 'cyberpunk city, neon lights, dystopian future, high-tech, Blade Runner style',
    imageUrl: 'https://picsum.photos/seed/cyberpunk/300/200',
  },
  {
    id: '3d-render',
    name: '3D Render',
    promptSuffix: '3D render, octane render, high detail, trending on artstation, cinematic',
    imageUrl: 'https://picsum.photos/seed/3d-render/300/200',
  },
  {
    id: 'pixel-art',
    name: 'Pixel Art',
    promptSuffix: 'pixel art, 16-bit, detailed, vibrant color palette, retro gaming style',
    imageUrl: 'https://picsum.photos/seed/pixel-art/300/200',
  },
   {
    id: 'fantasy',
    name: 'Fantasy',
    promptSuffix: 'epic fantasy, digital painting, majestic, D&D, lord of the rings style',
    imageUrl: 'https://picsum.photos/seed/fantasy/300/200',
  },
];
