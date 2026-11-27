import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist/wght.css';
import '@fontsource-variable/newsreader/wght.css';
import { App } from './App.jsx';
import './styles.css';
import './atlas.css';
import './navigation.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>,
);
