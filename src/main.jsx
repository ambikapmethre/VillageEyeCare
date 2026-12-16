import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/urbanist';
import '@fontsource-variable/inter';
import './styles/tokens.css';
import './styles/base.css';
import App from './App.jsx';
import { initTracking } from './tracking.js';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

initTracking();
