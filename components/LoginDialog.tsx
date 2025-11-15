
import React, { useState, useEffect } from 'react';
import { useUser } from '../hooks/useUser';
import { Icon } from './Icon';
import { Spinner } from './Spinner';
import { FirebaseError } from 'firebase/app';

interface LoginDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const getFriendlyErrorMessage = (errorCode: string): string => {
    switch (errorCode) {
        case 'auth/email-already-in-use':
            return 'This email address is already in use by another account.';
        case 'auth/invalid-email':
            return 'Please enter a valid email address.';
        case 'auth/weak-password':
            return 'Password is too weak. It should be at least 6 characters.';
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
             return 'Invalid email or password. Please try again.';
        default:
            return 'An unexpected error occurred. Please try again.';
    }
}

export const LoginDialog: React.FC<LoginDialogProps> = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { authMethods } = useUser();

  useEffect(() => {
    // Reset form when dialog is opened or mode changes
    if (isOpen) {
      setName('');
      setEmail('');
      setPassword('');
      setError(null);
      setIsSubmitting(false);
    }
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const handleAuthAction = async (action: () => Promise<void>) => {
    setError(null);
    setIsSubmitting(true);
    try {
      await action();
      onClose();
    } catch (err) {
      if (err instanceof FirebaseError) {
        setError(getFriendlyErrorMessage(err.code));
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup') {
      handleAuthAction(() => authMethods.signUp(name, email, password));
    } else {
      handleAuthAction(() => authMethods.logIn(email, password));
    }
  };
  
  const handleGoogleLogin = () => {
    handleAuthAction(authMethods.logInWithGoogle);
  };

  const title = mode === 'login' ? 'Welcome Back' : 'Create Your Account';
  const buttonText = mode === 'login' ? 'Sign In' : 'Sign Up';
  const toggleText = mode === 'login' ? "Don't have an account?" : "Already have an account?";
  const toggleActionText = mode === 'login' ? 'Sign Up' : 'Sign In';

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4"
      aria-labelledby="login-dialog-title"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-2xl shadow-xl border border-gray-700/50 p-8 max-w-md w-full text-center transform transition-all"
        role="document"
        onClick={(e) => e.stopPropagation()}
      >
        <Icon name="sparkles" className="mx-auto h-10 w-10 text-indigo-400" />
        <h2 id="login-dialog-title" className="text-2xl font-bold mt-4 text-white">
          {title}
        </h2>
        <p className="text-gray-400 mt-2">
          To continue to AI Image Studio
        </p>
        
        <div className="mt-6 space-y-4">
          <button 
            onClick={handleGoogleLogin}
            disabled={isSubmitting}
            className="w-full flex items-center justify-center bg-white hover:bg-gray-200 text-gray-800 font-semibold py-2.5 px-4 rounded-lg shadow-md transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon name="google" className="w-5 h-5 mr-3" />
            Sign in with Google
          </button>

          <div className="flex items-center">
              <hr className="flex-grow border-t border-gray-600"/>
              <span className="mx-4 text-gray-500 text-sm">OR</span>
              <hr className="flex-grow border-t border-gray-600"/>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {mode === 'signup' && (
              <div className="relative">
                <Icon name="user" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="w-full bg-gray-900/70 border border-gray-600 rounded-lg py-2.5 pl-10 pr-3 text-gray-200 focus:ring-2 focus:ring-indigo-500" required/>
              </div>
            )}
             <div className="relative">
              <Icon name="email" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-gray-900/70 border border-gray-600 rounded-lg py-2.5 pl-10 pr-3 text-gray-200 focus:ring-2 focus:ring-indigo-500" required/>
            </div>
             <div className="relative">
              <Icon name="password" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="password" placeholder="Password (min. 6 characters)" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-gray-900/70 border border-gray-600 rounded-lg py-2.5 pl-10 pr-3 text-gray-200 focus:ring-2 focus:ring-indigo-500" required/>
            </div>
            
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-lg shadow-lg transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? <Spinner className="w-5 h-5" /> : buttonText}
            </button>
          </form>
        </div>
        
        <p className="mt-6 text-sm text-gray-400">
          {toggleText}{' '}
          <button 
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            {toggleActionText}
          </button>
        </p>

      </div>
    </div>
  );
};
