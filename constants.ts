
import type { AspectRatio, ArtisticStyle, ColorPalette, Mood } from './types';

export const ASPECT_RATIOS: readonly AspectRatio[] = ["9:16", "16:9", "1:1", "3:4", "4:3"];
export const DEFAULT_ASPECT_RATIO: AspectRatio = "9:16";

export const ARTISTIC_STYLES: readonly ArtisticStyle[] = ["Default", "Photorealistic", "Impressionist", "Abstract", "Anime", "Minimalist", "Cyberpunk"];
export const DEFAULT_ARTISTIC_STYLE: ArtisticStyle = "Default";

export const COLOR_PALETTES: readonly ColorPalette[] = ["Default", "Vibrant", "Warm Tones", "Cool Blues", "Monochromatic", "Pastel"];
export const DEFAULT_COLOR_PALETTE: ColorPalette = "Default";

export const MOODS: readonly Mood[] = ["Default", "Energetic", "Calm", "Mysterious", "Joyful", "Melancholic"];
export const DEFAULT_MOOD: Mood = "Default";
