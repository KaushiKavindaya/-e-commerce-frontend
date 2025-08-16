import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard'; // <-- Import ProductCard
import './HomePage.css';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch all products from the API
        axios.get('http://127.0.0.1:8000/api/products')
            .then(response => {
                setProducts(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("There was an error fetching the products!", error);
                setLoading(false);
            });
    }, []); // The empty array [] means this effect runs only once

    // We can slice the products array to get different sets for each section
    const newArrivals = products.slice(0, 4);
    const trendingProducts = products.slice(products.length - 4); // Example: last 4 products

    return (
        <div className="homepage">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Summer Collection</h1>
                    <p>Discover the latest trends in summer fashion.</p>
                    <button className="hero-button">Shop Now</button>
                </div>
            </section>

            {/* --- NEW New Arrivals Section --- */}
            <section className="product-showcase-section">
                <h2 className="section-title">New Arrivals</h2>
                <div className="product-carousel">
                    {loading ? <p>Loading...</p> : newArrivals.map(product => (
                        <ProductCard key={`new-${product.id}`} product={product} />
                    ))}
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section">
                <div className="categories-grid">
                    <CategoryCard title="Women" imageUrl="https://uptownsrilanka.com/wp-content/uploads/2023/10/womens-collection.jpg" link="/shop/women" className="women" />
                    <CategoryCard title="Men" imageUrl="https://uptownsrilanka.com/wp-content/uploads/2023/10/mens-collection.jpg" link="/shop/men" className="men" />
                    <CategoryCard title="Find Your Fit" imageUrl="https://uptownsrilanka.com/wp-content/uploads/2023/10/find-your-fit.jpg" link="/fit-guide" className="find-fit" />
                    <CategoryCard title="Accessories" imageUrl="https://images.unsplash.com/photo-1591561954557-28e71b7a5800?q=80&w=1887&auto=format&fit=crop" link="/shop/accessories" className="accessories" />
                </div>
            </section>

            {/* --- NEW Trending Now Section --- */}
            <section className="product-showcase-section trending-section">
                <h2 className="section-title">Trending Now</h2>
                <div className="product-carousel">
                     {loading ? <p>Loading...</p> : trendingProducts.map(product => (
                        <ProductCard key={`trending-${product.id}`} product={product} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;