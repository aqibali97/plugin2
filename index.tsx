import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

// Support both standalone (root) and WordPress (nutrilabel-wp-root)
const rootElement = document.getElementById('nutrilabel-wp-root') || document.getElementById('root');

if (!rootElement) {
  console.error('NutriLabel AI: Failed to find the root element (checked "nutrilabel-wp-root" and "root")');
} else {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
