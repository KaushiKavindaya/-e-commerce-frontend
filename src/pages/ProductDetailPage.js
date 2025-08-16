import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // State for user selections
    const [selectedImage, setSelectedImage] = useState('');
    const [selectedSize, setSelectedSize] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProductData = async () => {
            setLoading(true);
            try {
                // Fetch the main product
                const productResponse = await axios.get(`http://127.0.0.1:8000/api/products/${id}`);
                const currentProduct = productResponse.data;
                setProduct(currentProduct);
                setSelectedImage(currentProduct.image_url); // Set default main image

                // Fetch all products to find related ones
                const allProductsResponse = await axios.get('http://127.0.0.1:8000/api/products');
                const related = allProductsResponse.data.filter(p => 
                    p.main_category === currentProduct.main_category && p.id !== currentProduct.id
                ).slice(0, 5); // Get up to 5 related items
                setRelatedProducts(related);

            } catch (error) {
                console.error("Error fetching product data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProductData();
        // Reset selections when ID changes
        setSelectedSize(null);
        setQuantity(1);

    }, [id]);

    const handleQuantityChange = (amount) => {
        setQuantity(prev => Math.max(1, prev + amount)); // Ensure quantity is at least 1
    };

    if (loading) return <p className="loading-text">Loading Product...</p>;
    if (!product) return <p className="loading-text">Product not found.</p>;

    const isInStock = product.stock > 0;
    const gallery = [product.image_url, ...(product.gallery_images || [])];

    return (
        <div className="product-detail-page">
            <div className="product-detail-main-content">
                {/* Image Gallery Column */}
                <div className="gallery-container">
                    <div className="gallery-thumbnails">
                        {gallery.map((imgUrl, index) => (
                            <img 
                                key={index} 
                                src={imgUrl} 
                                alt={`Thumbnail ${index + 1}`}
                                className={selectedImage === imgUrl ? 'active' : ''}
                                onClick={() => setSelectedImage(imgUrl)}
                            />
                        ))}
                    </div>
                    <div className="gallery-main-view">
                        <img src={selectedImage} alt={product.name} />
                    </div>
                </div>

                {/* Info Column */}
                <div className="info-container">
                    <span className="product-code">CODE: {product.product_code}</span>
                    <span className={`stock-status ${isInStock ? 'in-stock' : 'out-of-stock'}`}>
                        {isInStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                    <h1 className="product-title">{product.name}</h1>
                    <p className="product-description">{product.description}</p>
                    
                    <div className="price-box">
                        {product.sale_price ? (
                            <>
                                <span className="price sale">Rs {product.sale_price}</span>
                                <span className="price original">Rs {product.price}</span>
                            </>
                        ) : (
                            <span className="price">Rs {product.price}</span>
                        )}
                    </div>

                    <div className="selector-group">
                        <label>Color: <span>{product.color}</span></label>
                    </div>

                    <div className="selector-group">
                        <label>Size:</label>
                        <div className="size-options">
                            {product.sizes?.map(size => (
                                <button 
                                    key={size} 
                                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    <div className="quantity-add-to-cart">
                        <div className="quantity-selector">
                            <button onClick={() => handleQuantityChange(-1)}>-</button>
                            <span>{quantity}</span>
                            <button onClick={() => handleQuantityChange(1)}>+</button>
                        </div>
                        <button className="add-to-cart-btn" disabled={!isInStock}>
                            {isInStock ? 'ADD TO CART' : 'OUT OF STOCK'}
                        </button>
                    </div>

                    <div className="product-meta">
                        <p><strong>Categories:</strong> {product.main_category}, {product.sub_category}</p>
                    </div>
                </div>
            </div>

            {/* Related Items Section */}
            <div className="related-items-section">
                <h2 className="section-title">Related Items</h2>
                <div className="related-items-carousel">
                    {relatedProducts.map(relatedProduct => (
                        <ProductCard key={relatedProduct.id} product={relatedProduct} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;