import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'lenis/dist/lenis.css';
import App from './App.jsx';
// Last, so the site's styles win over the React Bits defaults.
import './styles.css';

const root = document.getElementById('root');
createRoot(root).render(
  <StrictMode>
    <App page={root.dataset.page || 'home'} />
  </StrictMode>
);
