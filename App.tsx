
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptForm } from './components/PromptForm';
import { ImageDisplay } from './components/ImageDisplay';
import { Footer } from './components/Footer';
import { LoginDialog } from './components/LoginDialog';
import { GeneratedImage } from './types';
import { generateImage as generateImageService } from './services/generateImage';
import { IMAGE_STYLE_PRESETS } from './constants';
import { UserProvider } from './contexts/UserContext';
import { useUser } from './hooks/useUser';

const App: React.FC = () => {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
};

const AppContent: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState<boolean>(false);

  const { user } = useUser();

  const handleGenerateImage = useCallback(async (prompt: string, styleId: string) => {
    if (!prompt) {
      setError('Please enter a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    const selectedStyle = IMAGE_STYLE_PRESETS.find(s => s.id === styleId);
    if (!selectedStyle) {
        setError('Invalid style selected.');
        setIsLoading(false);
        return;
    }
    
    const fullPrompt = `${prompt}, ${selectedStyle.promptSuffix}`;

    try {
      const imageUrl = await generateImageService(fullPrompt);
      setGeneratedImage({
        url: imageUrl,
        prompt: prompt,
        style: selectedStyle.name,
        fullPrompt: fullPrompt,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 font-sans">
      <Header onLoginClick={() => setIsLoginDialogOpen(true)} />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center">
        <div className="w-full max-w-4xl">
          <PromptForm 
            isLoading={isLoading} 
            onSubmit={handleGenerateImage}
            disabled={!user}
          />
          <ImageDisplay 
            isLoading={isLoading} 
            error={error} 
            generatedImage={generatedImage} 
          />
        </div>
      </main>
      <Footer />
      <LoginDialog isOpen={isLoginDialogOpen} onClose={() => setIsLoginDialogOpen(false)} />
    </div>
  );
};

export default App;
