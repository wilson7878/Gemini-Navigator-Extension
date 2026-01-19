import React, { useState, useEffect, useCallback } from 'react';
import { ToggleButton } from './components/ToggleButton';
import { Sidebar } from './components/Sidebar';
import { scanForUserMessages, scrollToMessage, getScrollContainer } from './services/domService';
import { ChatMessage } from './types';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Scanning logic wrapped in useCallback
  const handleScan = useCallback(() => {
    const foundMessages = scanForUserMessages();
    // Only update state if count changes to avoid unnecessary re-renders
    // In a production app, we would do a deep comparison or check IDs
    setMessages(prev => {
      if (prev.length !== foundMessages.length) {
        return foundMessages;
      }
      return prev;
    });
  }, []);

  // Initial Scan
  useEffect(() => {
    // Initial delay to allow page load
    const timer = setTimeout(handleScan, 1000);
    return () => clearTimeout(timer);
  }, [handleScan]);

  // MutationObserver Setup
  useEffect(() => {
    const scrollContainer = getScrollContainer();
    if (!scrollContainer) return;

    const observer = new MutationObserver((mutations) => {
      let shouldScan = false;
      for (const mutation of mutations) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          shouldScan = true;
          break;
        }
      }
      
      if (shouldScan) {
        handleScan();
      }
    });

    observer.observe(scrollContainer, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [handleScan]);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleMessageClick = (id: string) => {
    scrollToMessage(id);
    // On mobile, maybe close the sidebar? Keeping it open for now for desktop utility.
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <div className="gemini-navigator-root font-sans">
      <ToggleButton 
        isOpen={isOpen} 
        onClick={toggleSidebar} 
        messageCount={messages.length} 
      />
      
      <Sidebar 
        isOpen={isOpen} 
        messages={messages} 
        onMessageClick={handleMessageClick} 
      />
    </div>
  );
};

export default App;
