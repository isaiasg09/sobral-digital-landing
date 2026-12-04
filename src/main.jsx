import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import 'lenis/dist/lenis.css';
import { App } from './App';
import { iniciarRolagem } from './lib/rolagem';
import './index.css';

iniciarRolagem();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>
);
