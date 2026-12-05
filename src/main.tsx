import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Tira as metas da versão pré-renderizada (SEO); o React volta a pô-las.
document.querySelectorAll('[data-prerender]').forEach((e) => e.remove());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
