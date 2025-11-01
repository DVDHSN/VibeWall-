
import { GoogleGenAI } from "@google/genai";
import type { AspectRatio, ArtisticStyle, ColorPalette, Mood } from '../types';

export async function generateWallpapers(
  prompt: string,
  aspectRatio: AspectRatio,
  artisticStyle: ArtisticStyle,
  colorPalette: ColorPalette,
  mood: Mood
): Promise<string[]> {
  if (!process.env.API_KEY) {
    // In a real app, you might show this to the user in a more friendly way
    throw new Error("API_KEY environment variable not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    // We enhance the prompt to guide the model towards generating high-quality wallpapers.
    const stylePrompt = artisticStyle !== 'Default' ? `${artisticStyle} style, ` : '';
    const colorPrompt = colorPalette !== 'Default' ? `${colorPalette}, ` : '';
    const moodPrompt = mood !== 'Default' ? `${mood} mood, ` : '';
    
    const enhancedPrompt = `phone wallpaper, ${prompt}, ${stylePrompt}${colorPrompt}${moodPrompt}high resolution, stunning detail, 8k, cinematic lighting`;

    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: enhancedPrompt,
      config: {
        numberOfImages: 4,
        outputMimeType: 'image/jpeg',
        aspectRatio: aspectRatio,
      },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error("The API did not return any images. The prompt might have been blocked.");
    }

    return response.generatedImages.map(img => `data:image/jpeg;base64,${img.image.imageBytes}`);
  } catch (error) {
    console.error("Error generating images:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate images: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating images.");
  }
}
