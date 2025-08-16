import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ title, imageUrl, link, className = '' }) => {
    return (
        <Link to={link} className={`category-card ${className}`}>
            <img src={imageUrl} alt={title} className="category-image" />
            <div className="category-title">
                {title.split(' ').map((word, index) => (
                    <span key={index}>{word}</span>
                ))}
            </div>
        </Link>
    );
};

export default CategoryCard;