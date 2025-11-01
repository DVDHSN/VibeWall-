import React, { useState, useCallback } from 'react';
import { generateWallpapers } from './services/geminiService';
import PromptForm from './components/PromptForm';
import ImageGrid from './components/ImageGrid';
import FullscreenView from './components/FullscreenView';
import Loader from './components/Loader';
import { SparklesIcon } from './components/icons/SparklesIcon';
import type { GeneratedImage, AspectRatio, ArtisticStyle, ColorPalette, Mood, DownloadFormat } from './types';
import { DEFAULT_ASPECT_RATIO, DEFAULT_ARTISTIC_STYLE, DEFAULT_COLOR_PALETTE, DEFAULT_MOOD } from './constants';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(DEFAULT_ASPECT_RATIO);
  const [artisticStyle, setArtisticStyle] = useState<ArtisticStyle>(DEFAULT_ARTISTIC_STYLE);
  const [colorPalette, setColorPalette] = useState<ColorPalette>(DEFAULT_COLOR_PALETTE);
  const [mood, setMood] = useState<Mood>(DEFAULT_MOOD);

  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  const handleGenerate = useCallback(async (
    currentPrompt: string,
    currentAspectRatio: AspectRatio,
    currentArtisticStyle: ArtisticStyle,
    currentColorPalette: ColorPalette,
    currentMood: Mood
  ) => {
    if (!currentPrompt || isLoading) return;

    setIsLoading(true);
    setError(null);
    setImages([]); // Clear previous images

    try {
      const imageSrcs = await generateWallpapers(currentPrompt, currentAspectRatio, currentArtisticStyle, currentColorPalette, currentMood);
      const generatedImages: GeneratedImage[] = imageSrcs.map(src => ({
        src,
        prompt: currentPrompt,
        aspectRatio: currentAspectRatio,
        artisticStyle: currentArtisticStyle,
        colorPalette: currentColorPalette,
        mood: currentMood,
      }));
      setImages(generatedImages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const handleRemix = (image: GeneratedImage) => {
    setSelectedImage(null);
    setPrompt(image.prompt);
    setAspectRatio(image.aspectRatio);
    setArtisticStyle(image.artisticStyle);
    setColorPalette(image.colorPalette);
    setMood(image.mood);
    // Short delay to allow modal to close before starting new generation
    setTimeout(() => {
      handleGenerate(image.prompt, image.aspectRatio, image.artisticStyle, image.colorPalette, image.mood);
    }, 300);
  };

  const handleDownload = (image: GeneratedImage, format: DownloadFormat) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);

      const mimeType = `image/${format === 'jpg' ? 'jpeg' : format}`;
      const dataUrl = canvas.toDataURL(mimeType, 1.0);

      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `VibeWall-${Date.now()}.${format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };
    img.src = image.src;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900 text-gray-100 flex flex-col">
      <main className="flex-grow container mx-auto p-4 pt-8 md:pt-12 mb-48 md:mb-40">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
            VibeWall
          </h1>
          <p className="text-gray-400 mt-2">Generate your next phone wallpaper from a vibe.</p>
        </header>

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative text-center mb-6">
            <strong>Error:</strong> {error}
          </div>
        )}

        {isLoading && <Loader />}

        {!isLoading && images.length === 0 && (
          <div className="text-center text-gray-500 flex flex-col items-center justify-center h-64">
            <SparklesIcon className="w-16 h-16 mb-4" />
            <p className="text-xl">Describe a vibe to get started...</p>
            <p className="mt-2 text-sm">e.g., "Bioluminescent forest at night"</p>
          </div>
        )}

        <ImageGrid images={images} onImageClick={setSelectedImage} />
      </main>

      <PromptForm
        prompt={prompt}
        setPrompt={setPrompt}
        aspectRatio={aspectRatio}
        setAspectRatio={setAspectRatio}
        artisticStyle={artisticStyle}
        setArtisticStyle={setArtisticStyle}
        colorPalette={colorPalette}
        setColorPalette={setColorPalette}
        mood={mood}
        setMood={setMood}
        isLoading={isLoading}
        onSubmit={() => handleGenerate(prompt, aspectRatio, artisticStyle, colorPalette, mood)}
      />

      {selectedImage && (
        <FullscreenView
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
          onDownload={handleDownload}
          onRemix={handleRemix}
        />
      )}
    </div>
  );
};

export default App;