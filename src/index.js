import React from 'react';
import ReactDOM from 'react-dom/client'; // Import from 'react-dom/client'
import './index.css';
import App from './App';

import { onCLS, onFCP, onFID, onLCP } from 'web-vitals';

// Function to log web vitals metrics
const logWebVitals = (metric) => {
  console.log(metric);
};

// Track web vitals metrics
onCLS(logWebVitals);
onFCP(logWebVitals);
onFID(logWebVitals);
onLCP(logWebVitals);

// Create the root and render the App component
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
