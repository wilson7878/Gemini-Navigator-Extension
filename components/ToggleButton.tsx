import React from 'react';

interface ToggleButtonProps {
  isOpen: boolean;
  onClick: () => void;
  messageCount: number;
}

export const ToggleButton: React.FC<ToggleButtonProps> = ({ isOpen, onClick, messageCount }) => {
  return (
    <button
      onClick={onClick}
      className={`
        fixed bottom-6 right-6 z-50 
        flex items-center justify-center 
        w-14 h-14 rounded-full shadow-lg 
        transition-all duration-300 ease-in-out
        hover:scale-105 active:scale-95
        ${isOpen 
          ? 'bg-red-500 hover:bg-red-600 text-white' 
          : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
        }
      `}
      aria-label={isOpen ? "Close Navigation" : "Open Navigation"}
    >
      {isOpen ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      ) : (
        <div className="relative">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="8" y1="6" x2="21" y2="6"></line>
            <line x1="8" y1="12" x2="21" y2="12"></line>
            <line x1="8" y1="18" x2="21" y2="18"></line>
            <line x1="3" y1="6" x2="3.01" y2="6"></line>
            <line x1="3" y1="12" x2="3.01" y2="12"></line>
            <line x1="3" y1="18" x2="3.01" y2="18"></line>
          </svg>
          {messageCount > 0 && (
            <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
              {messageCount}
            </span>
          )}
        </div>
      )}
    </button>
  );
};
