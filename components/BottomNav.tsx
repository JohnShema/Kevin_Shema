import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const BottomNav: React.FC = () => {
    return (
        <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-gray-900/60 backdrop-blur-md border border-gray-700/50 shadow-xl z-50 rounded-full">
            <div className="flex items-center justify-center gap-x-2 px-3 py-2">
                {NAV_LINKS.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        title={item.label}
                        aria-label={item.label}
                        className={({ isActive }) =>
                            `flex items-center justify-center h-12 w-12 rounded-full transition-all duration-300 ease-in-out transform hover:scale-110 ${
                                isActive 
                                    ? 'bg-accent text-gray-900 shadow-lg shadow-accent/30' 
                                    : 'text-gray-400 hover:text-accent'
                            }`
                        }
                    >
                        {item.icon}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;