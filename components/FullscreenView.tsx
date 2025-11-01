import React, { useState, useEffect, useRef } from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { RemixIcon } from './icons/RemixIcon';
import { CloseIcon } from './icons/CloseIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import type { GeneratedImage, DownloadFormat } from '../types';

interface FullscreenViewProps {
  image: GeneratedImage;
  onClose: () => void;
  onDownload: (image: GeneratedImage, format: DownloadFormat) => void;
  onRemix: (image: GeneratedImage) => void;
}

const FullscreenView: React.FC<FullscreenViewProps> = ({ image, onClose, onDownload, onRemix }) => {
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    
    const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setShowDownloadOptions(false);
        }
    };
    if (showDownloadOptions) {
        document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose, showDownloadOptions]);

  const handleDownloadClick = (format: DownloadFormat) => {
    onDownload(image, format);
    setShowDownloadOptions(false);
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full h-full p-4 md:p-8 flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative max-w-sm w-full md:max-w-md lg:max-w-lg aspect-[9/16] shadow-2xl shadow-purple-500/20">
            <img
            src={image.src}
            alt={image.prompt}
            className="w-full h-full object-contain rounded-lg"
            />
        </div>
        
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowDownloadOptions(!showDownloadOptions)}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300"
              aria-haspopup="true"
              aria-expanded={showDownloadOptions}
              aria-label="Show download options"
            >
              <DownloadIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Download</span>
              <ChevronDownIcon className={`w-4 h-4 transition-transform ${showDownloadOptions ? 'rotate-180' : ''}`} />
            </button>
            {showDownloadOptions && (
              <div className="absolute bottom-full mb-2 w-full bg-gray-800 border border-gray-700 rounded-lg shadow-lg animate-fade-in-up">
                <ul className="py-1" role="menu">
                  <li>
                    <button onClick={() => handleDownloadClick('jpg')} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-purple-600 rounded-t-md" role="menuitem">
                      as JPG
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleDownloadClick('png')} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-purple-600" role="menuitem">
                      as PNG
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleDownloadClick('webp')} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-purple-600 rounded-b-md" role="menuitem">
                      as WEBP
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
          <button
            onClick={() => onRemix(image)}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300"
            aria-label="Remix image"
          >
            <RemixIcon className="w-5 h-5" />
            <span className="hidden sm:inline">Remix</span>
          </button>
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-900/70 backdrop-blur-md text-white rounded-full p-2 hover:bg-gray-700 transition-colors"
          aria-label="Close fullscreen view"
        >
          <CloseIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default FullscreenView;