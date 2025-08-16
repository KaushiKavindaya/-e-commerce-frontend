import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IoHomeOutline, IoSearchOutline, IoPersonOutline, IoCartOutline } from 'react-icons/io5';
import { useAuth } from '../context/AuthContext'; // Import the Auth hook
import './Header.css';

// The component now accepts the onSearchClick prop from App.js
const Header = ({ onSearchClick }) => {
    // Get the current user state from our AuthContext
    const { user } = useAuth();
    const [activeMenu, setActiveMenu] = useState(null);

    const handleMouseEnter = (menu) => setActiveMenu(menu);
    const handleMouseLeave = () => setActiveMenu(null);

    const collections = {
        women: [
            { title: 'Crop Tops', link: 'crop-tops' }, { title: 'T-Shirts', link: 't-shirts' },
            { title: 'Top & Blouse', link: 'top-blouse' }, { title: 'Formal Wear', link: 'formal-wear' },
            { title: 'Pants & Trousers', link: 'pants-trousers' }, { title: 'Jackets & Hoodies', link: 'jackets-hoodies' },
            { title: 'Dresses', link: 'dresses' }, { title: 'Two Piece', link: 'two-piece' },
            { title: 'Shorts', link: 'shorts' },
        ],
        men: [
            { title: 'Casual Shirts', link: 'casual-shirts' }, { title: 'T-Shirts', link: 't-shirts' },
            { title: 'Shorts', link: 'shorts' }, { title: 'Two Piece', link: 'two-piece' },
            { title: 'Tanks', link: 'tanks' }, { title: 'Denim', link: 'denim' },
        ]
    };

    const renderMegaMenu = (menuType) => {
        // ... (This function remains unchanged, no need to copy it again if you have it)
        const currentCollection = collections[menuType];
        const imageUrl = menuType === 'women' 
            ? 'https://uptownsrilanka.com/wp-content/uploads/2023/10/womens-collection-1-300x400.jpg' 
            : 'https://uptownsrilanka.com/wp-content/uploads/2023/10/mens-collection-1-300x400.jpg';
        const title = menuType === 'women' ? "Women's Collections" : "Men's Collections";
        if (activeMenu !== menuType) return null;
        return (
            <div className="mega-menu">
                <div className="mega-menu-image"><img src={imageUrl} alt={`${menuType} collection`} /></div>
                <div className="mega-menu-links">
                    <h3><Link to={`/shop/${menuType}`}>{title}</Link></h3>
                    <div className="links-columns">
                        <ul>{currentCollection.slice(0, 5).map(item => (<li key={item.title}><Link to={`/shop/${menuType}/${item.link}`}>{item.title}</Link></li>))}</ul>
                        <ul>{currentCollection.slice(5).map(item => (<li key={item.title}><Link to={`/shop/${menuType}/${item.link}`}>{item.title}</Link></li>))}</ul>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <header className="site-header-uptown" onMouseLeave={handleMouseLeave}>
            <div className="header-container-uptown">
                <nav className="nav-left">
                    <ul>
                        <li><Link to="/"><IoHomeOutline size={20} /></Link></li>
                        <li><Link to="/shop">SHOP</Link></li>
                        <li onMouseEnter={() => handleMouseEnter('women')}><Link to="/shop/women">WOMEN</Link>{renderMegaMenu('women')}</li>
                        <li onMouseEnter={() => handleMouseEnter('men')}><Link to="/shop/men">MEN</Link>{renderMegaMenu('men')}</li>
                        <li><Link to="/shop/jewellery">JEWELLERY</Link></li>
                        <li><Link to="/shop/vouchers">VOUCHERS</Link></li>
                        <li><Link to="/shop/offers">OFFERS</Link></li>
                    </ul>
                </nav>

                <div className="logo-center"><Link to="/">UPTOWN</Link></div>

                <div className="nav-right">
                    {/* The search icon now triggers the modal via the function passed from App.js */}
                    <div className="icon-wrapper" onClick={onSearchClick}>
                        <IoSearchOutline size={20} />
                    </div>

                    {/* The account icon is now a dynamic Link.
                        It goes to /account if the user is logged in, otherwise to /login. */}
                    <Link to={user ? "/account" : "/login"} className="icon-wrapper">
                        <IoPersonOutline size={20} />
                    </Link>

                    <div className="icon-wrapper">
                        <IoCartOutline size={20} />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;