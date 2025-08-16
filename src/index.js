import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Import the AuthProvider from the context file you created.
import { AuthProvider } from './context/AuthContext';

/**
 * This is the entry point of your React application.
 */

// 1. Find the root DOM element in your public/index.html file.
const root = ReactDOM.createRoot(document.getElementById('root'));

// 2. Render the application into that root element.
root.render(
  // React.StrictMode is a tool for highlighting potential problems in an application.
  // It activates additional checks and warnings for its descendants.
  <React.StrictMode>
    
    {/*
      This is the most important part for your authentication setup.
      By wrapping the entire <App /> component in <AuthProvider>, you make the
      authentication context (the user object, login, logout, and register functions)
      globally available to any component in your app that needs it.
    */}
    <AuthProvider>
      <App />
    </AuthProvider>

  </React.StrictMode>
);