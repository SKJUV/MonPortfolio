import React, { useState, useEffect, useRef } from 'react';
import { Wifi, Battery, Command, Search } from 'lucide-react';
import { useTime } from '../../hooks/useTime';
import './TopBar.css';

const TopBar = () => {
    const time = useTime();
    const [activeMenu, setActiveMenu] = useState(null);
    const menuRef = useRef(null);

    const formattedTime = time.toLocaleString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
    });

    const menus = {
        File: ['New Window', 'Open...', 'Save', 'Print'],
        View: ['Toggle Fullscreen', 'Zoom In', 'Zoom Out'],
        Help: ['Documentation', 'About Portfolio']
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setActiveMenu(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleMenu = (menu) => {
        setActiveMenu(activeMenu === menu ? null : menu);
    };

    return (
        <div className="top-bar" ref={menuRef}>
            <div className="left">
                <div className="menu-item apple-icon">
                    <img src="/js-logo.svg" alt="JS Logo" style={{ width: 22, height: 22, filter: 'drop-shadow(0 0 8px rgba(96, 165, 250, 0.4))' }} />
                </div>
                <div className="menu-item app-name">Portfolio</div>

                {Object.keys(menus).map((menu) => (
                    <div
                        key={menu}
                        className={`menu-item ${activeMenu === menu ? 'active' : ''}`}
                        onClick={() => toggleMenu(menu)}
                    >
                        {menu}
                        {activeMenu === menu && (
                            <div className="dropdown-menu">
                                {menus[menu].map((item) => (
                                    <div key={item} className="dropdown-item">
                                        {item}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="right">
                <Search size={16} strokeWidth={2} style={{ marginRight: 10, opacity: 0.8 }} />
                <Wifi size={16} strokeWidth={2} />
                <Battery size={20} className="battery-icon" />
                <span className="clock">{formattedTime}</span>
            </div>
        </div>
    );
};

export default TopBar;
