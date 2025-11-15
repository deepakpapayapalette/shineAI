
export interface ImageStylePreset {
  id: string;
  name: string;
  promptSuffix: string;
  imageUrl: string;
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  style: string;
  fullPrompt: string;
}

export interface User {
  uid: string;
  name: string | null;
  email: string | null;
  avatarUrl: string | null;
}
