import { ChatMessage } from '../types';

/**
 * DOM Service
 * Updated for Real Gemini usage.
 * 
 * Note: Google obfuscates class names (e.g., .lb67f). 
 * We must rely on attributes or structural selectors that are less likely to change.
 */

export const getScrollContainer = (): HTMLElement | null => {
  // Gemini's scroll container usually resides within a 'main' tag or specific layout containers.
  // We can try to find the specific scroller, or fallback to body/documentElement for window scrolling.
  // In current Gemini, the main scrollable area is often infinite-scroll-container or main.
  
  // Strategy: Find the element that actually scrolls.
  const possibleScrollers = document.querySelectorAll('main, infinite-scroller, .conversation-container');
  
  for (let i = 0; i < possibleScrollers.length; i++) {
    const el = possibleScrollers[i] as HTMLElement;
    if (el.scrollHeight > el.clientHeight) {
        return el;
    }
  }

  return document.body; 
};

export const scanForUserMessages = (): ChatMessage[] => {
  const messages: ChatMessage[] = [];
  
  // REAL GEMINI SELECTORS STRATEGY:
  // 1. Look for user-specific attributes (data-is-user-message used to work, might have changed).
  // 2. Look for the "User" avatar or icon container.
  // 3. Look for elements with specific query text classes.
  
  // Current best guess for Gemini (User prompts often have specific data attributes or aria-labels)
  // We combine a few strategies to be robust.
  const selectorQuery = [
    '.user-query', // Sometimes used
    '[data-is-user-message="true"]', // Old reliable
    'div[data-message-id] > div:first-child:not([data-is-model-message])', // Structural guess
    '.user-message-bubble' // From our mock (keep for dev testing)
  ].join(',');

  const elements = document.querySelectorAll(selectorQuery);

  elements.forEach((el, index) => {
    const element = el as HTMLElement;
    
    // Filter out empty elements
    const text = element.innerText || element.textContent || '';
    if (text.trim().length < 2) return;

    // Generate a stable ID
    // Gemini often puts IDs on wrapper parents, let's try to grab that or generate one.
    let id = element.id;
    if (!id) {
        // Try to find a parent with an ID (often the message row has an ID)
        const parentWithId = element.closest('[id]');
        if (parentWithId) {
            id = parentWithId.id;
        } else {
            // Create one if absolutely necessary
            id = `gemini-nav-generated-${index}`;
            element.id = id;
        }
    }

    messages.push({
      id,
      text: text.trim(),
      element, // We keep the reference to the text element, but for scrolling we might target the parent later
      timestamp: Date.now()
    });
  });

  // Deduplicate messages based on ID or Text content slightly
  const uniqueMessages = messages.filter((msg, index, self) => 
    index === self.findIndex((t) => (
      t.id === msg.id
    ))
  );

  return uniqueMessages;
};

export const scrollToMessage = (elementId: string) => {
  const element = document.getElementById(elementId);
  if (element) {
    // Determine offset - Gemini has a fixed header usually
    const headerOffset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Highlight effect
    // We apply it to the element or its closest container to be visible
    const targetToHighlight = element.closest('div') || element;
    
    targetToHighlight.style.transition = 'background-color 0.5s ease';
    const originalBg = targetToHighlight.style.backgroundColor;
    targetToHighlight.style.backgroundColor = 'rgba(255, 235, 59, 0.3)'; // Yellow highlight
    
    setTimeout(() => {
        targetToHighlight.style.backgroundColor = originalBg;
    }, 1500);
  }
};