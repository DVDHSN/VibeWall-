
import React from 'react';
import { SendIcon } from './icons/SendIcon';
import { AspectRatioIcon } from './icons/AspectRatioIcon';
import { StyleIcon } from './icons/StyleIcon';
import { ColorIcon } from './icons/ColorIcon';
import { MoodIcon } from './icons/MoodIcon';
import type { AspectRatio, ArtisticStyle, ColorPalette, Mood } from '../types';
import { ASPECT_RATIOS, ARTISTIC_STYLES, COLOR_PALETTES, MOODS } from '../constants';

interface PromptFormProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (aspectRatio: AspectRatio) => void;
  artisticStyle: ArtisticStyle;
  setArtisticStyle: (style: ArtisticStyle) => void;
  colorPalette: ColorPalette;
  setColorPalette: (palette: ColorPalette) => void;
  mood: Mood;
  setMood: (mood: Mood) => void;
  isLoading: boolean;
  onSubmit: () => void;
}

const Selector: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: readonly string[];
  disabled: boolean;
}> = ({ icon, label, value, onChange, options, disabled }) => (
  <div className="relative group flex-1 min-w-[140px]">
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      className="w-full appearance-none bg-gray-700/50 pl-10 pr-4 py-2 text-white rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
      aria-label={label}
    >
      {options.map(option => (
        <option key={option} value={option} className="bg-gray-800 text-white">{option}</option>
      ))}
    </select>
    <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors pointer-events-none">
      {icon}
    </div>
  </div>
);

const PromptForm: React.FC<PromptFormProps> = ({ 
  prompt, setPrompt, 
  aspectRatio, setAspectRatio, 
  artisticStyle, setArtisticStyle,
  colorPalette, setColorPalette,
  mood, setMood,
  isLoading, onSubmit 
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900/50 backdrop-blur-lg border-t border-gray-700/50">
      <div className="container mx-auto p-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2 justify-center">
            <Selector
              icon={<AspectRatioIcon />}
              label="Select Aspect Ratio"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
              options={ASPECT_RATIOS}
              disabled={isLoading}
            />
            <Selector
              icon={<StyleIcon />}
              label="Select Artistic Style"
              value={artisticStyle}
              onChange={(e) => setArtisticStyle(e.target.value as ArtisticStyle)}
              options={ARTISTIC_STYLES}
              disabled={isLoading}
            />
            <Selector
              icon={<ColorIcon />}
              label="Select Color Palette"
              value={colorPalette}
              onChange={(e) => setColorPalette(e.target.value as ColorPalette)}
              options={COLOR_PALETTES}
              disabled={isLoading}
            />
            <Selector
              icon={<MoodIcon />}
              label="Select Mood"
              value={mood}
              onChange={(e) => setMood(e.target.value as Mood)}
              options={MOODS}
              disabled={isLoading}
            />
          </div>

          <div className="flex items-center gap-2 md:gap-4 bg-gray-800 rounded-full p-2 border border-gray-700 shadow-lg">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your vibe..."
              disabled={isLoading}
              className="w-full bg-transparent focus:outline-none text-white placeholder-gray-500 pl-4"
              aria-label="Wallpaper prompt"
            />
            <button
              type="submit"
              disabled={isLoading || !prompt}
              className="flex-shrink-0 bg-purple-600 hover:bg-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-full p-3 transition-all duration-300 transform enabled:hover:scale-110"
              aria-label="Generate wallpapers"
            >
              <SendIcon className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PromptForm;
