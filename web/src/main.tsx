import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { AppProvider } from './ui';

const el = document.getElementById('root');
if (!el) throw new Error('Не найден корневой элемент #root');

createRoot(el).render(
  <StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>,
);

// Register the PWA shell only in production. API/auth responses are
// explicitly excluded by the service worker and remain network-only.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error: unknown) => {
      console.warn('[pwa] service worker registration failed:', error);
    });
  });
}
