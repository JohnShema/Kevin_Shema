import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const BottomNav: React.FC = () => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const iconRefs = useRef<Array<HTMLDivElement | null>>([]);
    const [hoverX, setHoverX] = useState<number | null>(null);
    const [touchIndex, setTouchIndex] = useState<number | null>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleMouseMove = (e: MouseEvent) => {
            setHoverX(e.clientX);
        };
        const handleMouseLeave = () => {
            setHoverX(null);
        };

        container.addEventListener('mousemove', handleMouseMove);
        container.addEventListener('mouseleave', handleMouseLeave);
        return () => {
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    const getScaleForIndex = (index: number): number => {
        if (hoverX !== null) {
            const el = iconRefs.current[index];
            if (el) {
                const rect = el.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const distance = Math.abs(hoverX - centerX);
                const influence = Math.max(0, 1 - distance / 80); // 0..1 within ~80px radius
                return 1 + 0.5 * influence; // up to 1.5x at center
            }
        }

        if (touchIndex !== null) {
            const diff = Math.abs(index - touchIndex);
            if (diff === 0) return 1.5;
            if (diff === 1) return 1.2;
            return 1;
        }
        return 1;
    };

    const handleTouchStart = (index: number) => {
        setTouchIndex(index);
        window.setTimeout(() => setTouchIndex(null), 200);
    };

    return (
        <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-gray-900/60 backdrop-blur-md border border-gray-700/50 shadow-xl z-50 rounded-full">
            <div ref={containerRef} className="flex items-center justify-center gap-x-2 px-3 py-2">
                {NAV_LINKS.map((item, index) => (
                    <div
                        key={item.path}
                        ref={(el) => (iconRefs.current[index] = el)}
                        className="flex items-center justify-center"
                        style={{
                            transform: `scale(${getScaleForIndex(index).toFixed(3)})`,
                            transition: 'transform 180ms ease',
                            willChange: 'transform',
                            transformOrigin: 'bottom center'
                        }}
                        onTouchStart={() => handleTouchStart(index)}
                    >
                        <NavLink
                            to={item.path}
                            title={item.label}
                            aria-label={item.label}
                            className={({ isActive }) =>
                                `flex items-center justify-center h-12 w-12 rounded-full transition-colors duration-200 ${
                                    isActive 
                                        ? 'bg-accent text-gray-900 shadow-lg shadow-accent/30' 
                                        : 'text-gray-400 hover:text-accent'
                                }`
                            }
                        >
                            {item.icon}
                        </NavLink>
                    </div>
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;