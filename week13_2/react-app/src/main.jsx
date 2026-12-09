import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import '../../../style.css';
import './index.css';

// The lecture uses <BrowserRouter> here. GitHub Pages cannot send every URL
// (like /projects/1) back to index.html, so a refresh would give a 404.
// HashRouter keeps the route after a # (…/week13_2/#/projects/1), which works on Pages.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
