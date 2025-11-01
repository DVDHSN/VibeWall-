
import React from 'react';
import type { GeneratedImage } from '../types';

interface ImageGridProps {
  images: GeneratedImage[];
  onImageClick: (image: GeneratedImage) => void;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, onImageClick }) => {
  if (images.length === 0) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in">
      {images.map((image, index) => (
        <div
          key={index}
          className="aspect-[9/16] bg-gray-800 rounded-xl overflow-hidden cursor-pointer group relative transform transition-transform duration-300 hover:scale-105"
          onClick={() => onImageClick(image)}
        >
          <img
            src={image.src}
            alt={image.prompt}
            className="w-full h-full object-cover transition-opacity duration-500 opacity-0"
            onLoad={(e) => (e.currentTarget.style.opacity = '1')}
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <p className="text-white text-lg font-bold">View</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
