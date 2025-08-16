import React, { useState, useEffect } from 'react';

interface FadeTransitionEffectProps {
    titles: string[];
    intervalDuration?: number; // How long each title is displayed
}

/**
 * This component displays a series of titles, one at a time,
 * with a smooth fade-out and fade-in transition between them.
 * It has been updated to replace the old character-by-character typing effect.
 */
const TypingEffect: React.FC<FadeTransitionEffectProps> = ({ titles, intervalDuration = 3000 }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        if (!titles || titles.length <= 1) {
            return;
        }

        // Set an interval to trigger the fade-out animation
        const timer = setInterval(() => {
            setIsFading(true);
        }, intervalDuration);

        return () => clearInterval(timer);
    }, [titles, intervalDuration]);

    useEffect(() => {
        // When isFading becomes true, wait for the fade-out animation to complete
        if (isFading) {
            const timeout = setTimeout(() => {
                // Change the title index
                setCurrentIndex(prev => (prev + 1) % titles.length);
                // Trigger the fade-in animation
                setIsFading(false);
            }, 500); // This duration should match the CSS transition duration for opacity

            return () => clearTimeout(timeout);
        }
    }, [isFading, titles.length]);

    // Render nothing if titles are not available to prevent errors
    if (!titles || titles.length === 0) {
        return null;
    }

    return (
        <span
            className={`text-accent transition-opacity duration-500 ease-in-out ${
                isFading ? 'opacity-0' : 'opacity-100'
            }`}
        >
            {titles[currentIndex]}
        </span>
    );
};

export default TypingEffect;
