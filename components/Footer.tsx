
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-4 mt-8 border-t border-gray-700/50">
      <div className="container mx-auto px-4 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} AI Image Studio. Powered by Gemini.</p>
      </div>
    </footer>
  );
};
