export type AspectRatio = "9:16" | "16:9" | "1:1" | "3:4" | "4:3";

export type ArtisticStyle = "Default" | "Photorealistic" | "Impressionist" | "Abstract" | "Anime" | "Minimalist" | "Cyberpunk";
export type ColorPalette = "Default" | "Vibrant" | "Warm Tones" | "Cool Blues" | "Monochromatic" | "Pastel";
export type Mood = "Default" | "Energetic" | "Calm" | "Mysterious" | "Joyful" | "Melancholic";
export type DownloadFormat = "jpg" | "png" | "webp";

export interface GeneratedImage {
  src: string; // base64 data URL
  prompt: string;
  aspectRatio: AspectRatio;
  artisticStyle: ArtisticStyle;
  colorPalette: ColorPalette;
  mood: Mood;
}