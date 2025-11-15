
import React from 'react';
import { Icon } from './Icon';
import { useUser } from '../hooks/useUser';
import { Spinner } from './Spinner';

interface HeaderProps {
    onLoginClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLoginClick }) => {
  const { user, loading, authMethods } = useUser();

  const renderUserStatus = () => {
    if (loading) {
      return <Spinner className="w-6 h-6 text-gray-400" />;
    }

    if (user) {
      return (
        <div className="flex items-center space-x-4">
          <span className="text-gray-300 hidden sm:block">Welcome, {user.name?.split(' ')[0] || 'User'}!</span>
          <img src={user.avatarUrl ?? `https://i.pravatar.cc/150?u=${user.uid}`} alt={user.name || 'User Avatar'} className="w-8 h-8 rounded-full border-2 border-gray-600" />
          <button
            onClick={authMethods.logOut}
            className="flex items-center bg-gray-700 hover:bg-red-600/80 text-gray-300 hover:text-white font-semibold py-2 px-3 rounded-lg transition-colors duration-300"
            aria-label="Logout"
          >
            <Icon name="logout" className="w-5 h-5" />
          </button>
        </div>
      );
    }

    return (
       <button
        onClick={onLoginClick}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg transition-colors duration-300"
      >
        Login
      </button>
    );
  };

  return (
    <header className="py-3 border-b border-gray-700/50 shadow-lg bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center">
            {/* <Icon name="image" className="w-8 h-8 mr-3 text-indigo-400" /> */}
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Shine AI
            </h1>
        </div>
        <div className="flex items-center">
            {renderUserStatus()}
        </div>
      </div>
    </header>
  );
};
