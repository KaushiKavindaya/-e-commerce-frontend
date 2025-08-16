import React, { useState } from 'react';
import { IoChevronDown } from "react-icons/io5";

// A reusable accordion-style filter widget
const FilterWidget = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="filter-widget">
            <div className="widget-title-bar" onClick={() => setIsOpen(!isOpen)}>
                <h3 className="widget-title">{title}</h3>
                <IoChevronDown className={`chevron-icon ${isOpen ? 'open' : ''}`} />
            </div>
            <div className={`widget-content ${isOpen ? 'open' : ''}`}>
                {children}
            </div>
        </div>
    );
};

export default FilterWidget;