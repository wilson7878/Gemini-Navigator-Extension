import React, { useEffect, useRef } from 'react';
import { ChatMessage } from '../types';

interface SidebarProps {
  isOpen: boolean;
  messages: ChatMessage[];
  onMessageClick: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, messages, onMessageClick }) => {
  const listRef = useRef<HTMLUListElement>(null);

  // Auto-scroll to bottom of list when new messages appear
  useEffect(() => {
    if (isOpen && listRef.current) {
        // Optional: scroll to bottom logic if desired
    }
  }, [messages.length, isOpen]);

  return (
    <div
      className={`
        fixed top-0 right-0 h-full w-80 
        bg-white/95 backdrop-blur-md shadow-2xl z-40
        transform transition-transform duration-300 ease-in-out
        border-l border-gray-200
        flex flex-col
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}
    >
      <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-gray-50 to-white">
        <div>
          <h2 className="text-lg font-bold text-gray-800">Conversation Map</h2>
          <p className="text-xs text-gray-500">{messages.length} prompts found</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-gray-400 text-center p-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2 opacity-50">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <p className="text-sm">No user prompts detected yet.</p>
          </div>
        ) : (
          <ul ref={listRef} className="space-y-2">
            {messages.map((msg, index) => (
              <li key={msg.id}>
                <button
                  onClick={() => onMessageClick(msg.id)}
                  className="w-full text-left p-3 rounded-xl hover:bg-blue-50 group transition-all duration-200 border border-transparent hover:border-blue-100"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold mt-0.5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm text-gray-700 font-medium truncate group-hover:text-blue-700">
                        {msg.text}
                      </p>
                      <p className="text-xs text-gray-400 mt-1 truncate opacity-0 group-hover:opacity-100 transition-opacity">
                        Click to scroll
                      </p>
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      
      <div className="p-3 border-t border-gray-100 bg-gray-50 text-center">
        <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Gemini Navigator</p>
      </div>
    </div>
  );
};
