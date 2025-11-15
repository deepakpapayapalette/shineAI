
import React from 'react';
import { GeneratedImage } from '../types';
import { Spinner } from './Spinner';
import { Icon } from './Icon';

interface ImageDisplayProps {
  isLoading: boolean;
  error: string | null;
  generatedImage: GeneratedImage | null;
}

const WelcomeMessage: React.FC = () => (
    <div className="text-center p-8 border-2 border-dashed border-gray-700 rounded-2xl">
        <Icon name="image" className="mx-auto h-12 w-12 text-gray-500"/>
        <h3 className="mt-4 text-xl font-medium text-gray-300">Your masterpiece awaits</h3>
        <p className="mt-1 text-gray-500">Enter a prompt and choose a style to create an image.</p>
    </div>
);

const LoadingState: React.FC = () => (
    <div className="text-center p-8 border-2 border-dashed border-indigo-700/50 rounded-2xl bg-indigo-900/10 animate-pulse">
        <Spinner className="mx-auto h-12 w-12 text-indigo-400" />
        <h3 className="mt-4 text-xl font-medium text-indigo-300">Conjuring your vision...</h3>
        <p className="mt-1 text-indigo-400/80">The AI is painting with pixels. This might take a moment.</p>
    </div>
);

const ErrorState: React.FC<{ message: string }> = ({ message }) => (
    <div className="text-center p-8 border-2 border-red-700/50 rounded-2xl bg-red-900/10">
        <Icon name="alert" className="mx-auto h-12 w-12 text-red-400"/>
        <h3 className="mt-4 text-xl font-medium text-red-300">An Error Occurred</h3>
        <p className="mt-1 text-red-400/80">{message}</p>
    </div>
);

const ImageCard: React.FC<{ image: GeneratedImage }> = ({ image }) => {
    const downloadImage = () => {
        const link = document.createElement('a');
        link.href = image.url;
        link.download = `${image.prompt.slice(0, 30).replace(/\s/g, '_')}.jpeg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="bg-gray-800/50 rounded-2xl shadow-xl border border-gray-700/50 overflow-hidden">
            <div className="aspect-square bg-gray-900">
                <img src={image.url} alt={image.prompt} className="w-full h-full object-contain" />
            </div>
            <div className="p-4 space-y-3">
                 <p className="text-sm text-gray-400">
                    <span className="font-semibold text-gray-300">Prompt:</span> {image.prompt}
                </p>
                 <p className="text-sm text-gray-400">
                    <span className="font-semibold text-gray-300">Style:</span> {image.style}
                </p>
                 <button
                    onClick={downloadImage}
                    className="w-full flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg transition-colors duration-300"
                >
                    <Icon name="download" className="w-5 h-5 mr-2"/>
                    Download Image
                </button>
            </div>
        </div>
    );
};

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ isLoading, error, generatedImage }) => {
  return (
    <div className="mt-8">
      {isLoading && <LoadingState />}
      {error && !isLoading && <ErrorState message={error} />}
      {generatedImage && !isLoading && !error && <ImageCard image={generatedImage} />}
      {!isLoading && !error && !generatedImage && <WelcomeMessage />}
    </div>
  );
};
