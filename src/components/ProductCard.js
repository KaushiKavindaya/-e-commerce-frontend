import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IoEyeOutline } from 'react-icons/io5';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);

    // Function to render the sizes.
    const renderSizes = () => {
        if (!product.sizes || product.sizes.length === 0) {
            return <div className="no-sizes">No sizes available</div>;
        }

        // Create a display map for standard clothing sizes
        const sizeOrder = { 'S': 1, 'M': 2, 'L': 3, 'XL': 4, 'XXL': 5 };
        
        let sortedSizes;
        // Check if the first size is a number (like '28', '30') or a string (like 'S', 'M')
        if (!isNaN(parseInt(product.sizes[0]))) {
            sortedSizes = [...product.sizes].sort((a, b) => parseInt(a) - parseInt(b));
        } else {
            sortedSizes = [...product.sizes].sort((a, b) => (sizeOrder[a] || 99) - (sizeOrder[b] || 99));
        }


        // Limit to 5 sizes shown directly, add '...' if more
        const displayedSizes = sortedSizes.slice(0, 5);
        const hasMoreSizes = sortedSizes.length > 5;

        return (
            <div className="size-selector">
                {displayedSizes.map(size => (
                    <div key={size} className="size-box">{size}</div>
                ))}
                {hasMoreSizes && <div className="size-box-more">...</div>}
            </div>
        );
    };

    const isOutOfStock = product.stock <= 0;
    const isOnSale = product.sale_price && product.sale_price < product.price;

    return (
        <div 
            className="product-card-v2"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link to={`/product/${product.id}`} className="product-card-link">
                <div className="product-image-container">
                    <img src={product.image_url} alt={product.name} className="product-image" />
                    
                    {/* Banners */}
                    {isOnSale && <div className="sale-banner">On Sale</div>}
                    {isOutOfStock && <div className="stock-banner out-of-stock">Out Of Stock</div>}

                    {/* Quick View Overlay - appears on hover */}
                    <div className={`quick-view-overlay ${isHovered ? 'visible' : ''}`}>
                        {renderSizes()}
                        <button className="quick-view-button">
                            <IoEyeOutline /> QUICK VIEW
                        </button>
                    </div>
                </div>

                <div className="product-info">
                    <p className="product-name">{product.name}</p>
                    <div className="price-container">
                        {isOnSale ? (
                            <>
                                <p className="price sale">Rs {parseFloat(product.sale_price).toFixed(2)}</p>
                                <p className="price original">Rs {parseFloat(product.price).toFixed(2)}</p>
                            </>
                        ) : (
                            <p className="price">Rs {parseFloat(product.price).toFixed(2)}</p>
                        )}
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;