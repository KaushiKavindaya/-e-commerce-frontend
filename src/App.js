import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import Layout Components
import Header from './components/Header';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import ProtectedRoute from './components/ProtectedRoute';

// Import Page Components
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountPage from './pages/AccountPage';

// Import Global Stylesheet
import './App.css';

/**
 * The main App component.
 * It sets up the application's structure, routing, and top-level state.
 */
function App() {
  // State to control the visibility of the search modal
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="App">

        {/* The Search Modal is rendered here so it can overlay the entire app.
            Its state is controlled by the App component. */}
        <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

        {/* The Header component is passed a function to open the search modal. */}
        <Header onSearchClick={() => setIsSearchOpen(true)} />

        <main>
          <Routes>
            {/* --- PUBLIC ROUTES --- */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* --- SHOP & CATEGORY ROUTES (All use the dynamic ShopPage) --- */}
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/shop/:mainCategory" element={<ShopPage />} />
            <Route path="/shop/:mainCategory/:subCategory" element={<ShopPage />} />

            {/* --- PRODUCT DETAIL ROUTE --- */}
            <Route path="/product/:id" element={<ProductDetailPage />} />

            {/* --- PROTECTED ROUTES --- */}
            {/* The ProtectedRoute component wraps routes that require a user to be logged in. */}
            <Route element={<ProtectedRoute />}>
              <Route path="/account" element={<AccountPage />} />
              {/* You can add more protected routes here later, like /orders */}
            </Route>

          </Routes>
        </main>

        <Footer />
        
      </div>
    </BrowserRouter>
  );
}

export default App;