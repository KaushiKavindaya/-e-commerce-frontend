import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import FilterWidget from '../components/FilterWidget'; // <-- Import new component
import './ShopPage.css';

// --- CONFIGURATION OBJECT ---
// This object holds the unique settings for each page type
const pageConfig = {
    default: {
        title: 'Shop',
        bannerImage: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?q=80&w=2070&auto=format&fit=crop'
    },
    women: {
        title: 'Women',
        bannerImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop'
    },
    men: {
        title: 'Men',
        bannerImage: 'https://images.unsplash.com/photo-1610402601271-51a14b54a359?q=80&w=1935&auto=format&fit=crop'
    },
    jewellery: {
        title: 'Jewellery',
        bannerImage: 'https://images.unsplash.com/photo-1611652022417-a55339f97269?q=80&w=2070&auto=format&fit=crop'
    },
    vouchers: {
        title: 'Gift Vouchers',
        bannerImage: 'https://images.unsplash.com/photo-1552602990-ba760f54485b?q=80&w=2070&auto=format&fit=crop'
    },
    offers: {
        title: 'Exclusive Offers',
        bannerImage: 'https://images.unsplash.com/photo-1555529771-835f59fc5efe?q=80&w=1887&auto=format&fit=crop'
    }
};

const ShopPage = () => {
    const { mainCategory, subCategory } = useParams();
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const currentConfig = pageConfig[mainCategory] || pageConfig.default;

    useEffect(() => {
        setLoading(true);
        axios.get('http://127.0.0.1:8000/api/products')
            .then(response => {
                setProducts(response.data);
                setLoading(false);
            })
            .catch(error => { console.error("Error fetching products:", error); setLoading(false); });
    }, []);

    useEffect(() => {
        let currentProducts = products;
        if (mainCategory) {
            currentProducts = products.filter(p => p.main_category.toLowerCase() === mainCategory.toLowerCase());
            const relevantSubCats = ['All', ...new Set(currentProducts.map(p => p.sub_category).filter(Boolean))];
            setSubCategories(relevantSubCats);
        } else {
            setSubCategories([]);
        }
        if (subCategory) {
            currentProducts = currentProducts.filter(p => p.sub_category.toLowerCase().replace(/ /g, '-') === subCategory.toLowerCase());
        }
        setFilteredProducts(currentProducts);
    }, [products, mainCategory, subCategory]);

    const breadcrumbSub = subCategory ? subCategory.replace(/-/g, ' ') : '';

    return (
        <div className="shop-page">
            <div className="shop-header-banner" style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${currentConfig.bannerImage}')`}}>
                <h1>{currentConfig.title}</h1>
                <p>Home / {currentConfig.title} {breadcrumbSub && `/ ${breadcrumbSub}`}</p>
            </div>

            <div className="shop-container">
                <aside className="shop-sidebar">
                    <FilterWidget title="Filter by Category">
                        <ul className="category-list">
                            {subCategories.map(cat => {
                                const linkPath = cat === 'All' ? `/shop/${mainCategory}` : `/shop/${mainCategory}/${cat.toLowerCase().replace(/ /g, '-')}`;
                                const isActive = cat === 'All' ? !subCategory : subCategory === cat.toLowerCase().replace(/ /g, '-');
                                return (
                                    <li key={cat} className={isActive ? 'active' : ''}>
                                        <Link to={linkPath}>{cat}</Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </FilterWidget>
                     {/* Placeholder for future filters */}
                    <FilterWidget title="Filter by Color"><p className="placeholder-text">Coming Soon</p></FilterWidget>
                    <FilterWidget title="Filter by Size"><p className="placeholder-text">Coming Soon</p></FilterWidget>
                </aside>

                <main className="shop-main-content">
                    <div className="shop-toolbar">
                        <p>Showing {filteredProducts.length} results</p>
                    </div>
                    {loading ? <p>Loading...</p> : (
                        <div className="product-grid-shop">
                            {filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default ShopPage;