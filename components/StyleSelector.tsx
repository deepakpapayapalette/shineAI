
import React from 'react';
import { ImageStylePreset } from '../types';

interface StyleSelectorProps {
  styles: ImageStylePreset[];
  selectedStyleId: string;
  onSelect: (id: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ styles, selectedStyleId, onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {styles.map((style) => (
        <button
          key={style.id}
          type="button"
          onClick={() => onSelect(style.id)}
          className={`relative rounded-lg overflow-hidden border-2 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-400 ${
            selectedStyleId === style.id ? 'border-indigo-500 ring-2 ring-indigo-500' : 'border-gray-600 hover:border-indigo-500'
          }`}
        >
          <img src={style.imageUrl} alt={style.name} className="w-full h-20 object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white text-sm font-semibold text-center px-1">{style.name}</span>
          </div>
          {selectedStyleId === style.id && (
            <div className="absolute top-1 right-1 bg-indigo-500 text-white rounded-full p-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </button>
      ))}
    </div>
  );
};
