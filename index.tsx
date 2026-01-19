import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Define a unique ID for our extension's root element
const EXTENSION_ROOT_ID = 'gemini-navigator-extension-root';

// Function to inject the app
const injectApp = () => {
  // Prevent double injection
  if (document.getElementById(EXTENSION_ROOT_ID)) return;

  // Create the root element
  const rootElement = document.createElement('div');
  rootElement.id = EXTENSION_ROOT_ID;
  
  // Isolate styles slightly (optional, prevents some page CSS from bleeding in)
  rootElement.style.position = 'absolute';
  rootElement.style.top = '0';
  rootElement.style.left = '0';
  rootElement.style.zIndex = '9999';
  rootElement.style.pointerEvents = 'none'; // Let clicks pass through the container wrapper
  // Note: The children (Sidebar/Button) will need pointer-events: auto

  document.body.appendChild(rootElement);

  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <div style={{ pointerEvents: 'auto' }}>
        <App />
      </div>
    </React.StrictMode>
  );
};

// Initial injection
injectApp();

// Optional: Re-inject if Gemini does a full page re-render that wipes the body (rare in SPA but possible)
const observer = new MutationObserver(() => {
    if (!document.getElementById(EXTENSION_ROOT_ID)) {
        injectApp();
    }
});
observer.observe(document.body, { childList: true });
