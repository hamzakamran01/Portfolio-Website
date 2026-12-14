import React from 'react';
import ReactDOM from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import ServicePage from "./components/Services/ServicePage";
import './styles/tokens.css';
import './index.css';

// Check if the root element exists
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Failed to find the root element');
}

// Create the root and render the service page
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <HelmetProvider>
      <ServicePage />
    </HelmetProvider>
  </React.StrictMode>
);
