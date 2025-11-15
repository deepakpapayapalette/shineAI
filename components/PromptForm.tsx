
import React, { useState } from 'react';
import { StyleSelector } from './StyleSelector';
import { IMAGE_STYLE_PRESETS } from '../constants';
import { Spinner } from './Spinner';
import { Icon } from './Icon';

interface PromptFormProps {
  isLoading: boolean;
  onSubmit: (prompt: string, styleId: string) => void;
  disabled: boolean;
}

export const PromptForm: React.FC<PromptFormProps> = ({ isLoading, onSubmit, disabled }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [selectedStyleId, setSelectedStyleId] = useState<string>(IMAGE_STYLE_PRESETS[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled) return;
    onSubmit(prompt, selectedStyleId);
  };
  
  const isButtonDisabled = isLoading || disabled;

  return (
    <form onSubmit={handleSubmit} className="relative space-y-6 bg-gray-800/50 p-6 rounded-2xl shadow-xl border border-gray-700/50">
      {disabled && <div className="absolute inset-0 bg-gray-800/50 backdrop-blur-sm z-10 rounded-2xl cursor-not-allowed" />}
      <fieldset disabled={disabled} className="space-y-6">
        <div>
          <label htmlFor="prompt" className="block text-lg font-medium text-gray-300 mb-2">
            1. Enter your prompt
          </label>
          <textarea
            id="prompt"
            name="prompt"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full bg-gray-900/70 border border-gray-600 rounded-lg p-3 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 placeholder-gray-500 disabled:bg-gray-800/50 disabled:cursor-not-allowed"
            placeholder="e.g., A majestic lion wearing a crown, sitting on a throne"
          />
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-300 mb-3">2. Choose a style</h3>
          <StyleSelector
            styles={IMAGE_STYLE_PRESETS}
            selectedStyleId={selectedStyleId}
            onSelect={setSelectedStyleId}
          />
        </div>
      </fieldset>
      <div className="pt-2">
        <button
          type="submit"
          disabled={isButtonDisabled}
          className="w-full flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
        >
          {isLoading ? (
            <>
              <Spinner className="w-5 h-5 mr-3" />
              Generating...
            </>
          ) : disabled ? (
            'Login to Generate Image'
          ) : (
            <>
              <Icon name="sparkles" className="w-5 h-5 mr-2" />
              Generate Image
            </>
          )}
        </button>
      </div>
    </form>
  );
};
