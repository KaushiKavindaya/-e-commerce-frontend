import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './SearchModal.css';

const SearchModal = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    // Debounce effect
    useEffect(() => {
        if (query.length < 3) {
            setResults([]);
            return;
        }

        setLoading(true);
        const timerId = setTimeout(() => {
            axios.get(`http://127.0.0.1:8000/api/search?q=${query}`)
                .then(response => {
                    setResults(response.data);
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Search error:", error);
                    setLoading(false);
                });
        }, 500); // Wait for 500ms after user stops typing

        return () => clearTimeout(timerId); // Cleanup timeout on every keystroke
    }, [query]);

    if (!isOpen) return null;

    return (
        <div className="search-modal-overlay" onClick={onClose}>
            <div className="search-modal-content" onClick={(e) => e.stopPropagation()}>
                <h2>SEARCH PRODUCTS</h2>
                <input
                    type="text"
                    placeholder="Search products (min 3 characters)"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoFocus
                />
                <div className="search-results-container">
                    {loading && <p>Searching...</p>}
                    {!loading && query.length < 3 && <p>Enter at least 3 characters to search</p>}
                    {!loading && results.length === 0 && query.length >= 3 && <p>No products found for "{query}"</p>}
                    {!loading && results.length > 0 && (
                        <ul>
                            {results.map(product => (
                                <li key={product.id}>
                                    <Link to={`/product/${product.id}`} onClick={onClose}>
                                        <img src={product.image_url} alt={product.name} />
                                        <span>{product.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SearchModal;