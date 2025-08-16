
import React from 'react';
import TypingEffect from '../components/TypingEffect';
import { SOCIAL_LINKS } from '../constants';

const HomePage: React.FC = () => {
    const titles = ["Project Manager", "Data Analyst", "Process Automation Specialist", "Entrepreneur"];

    const socialLinksToDisplay = SOCIAL_LINKS.filter(
        link => link.name !== 'Facebook'
    );

    return (
        <div className="relative min-h-screen flex items-center justify-center text-center p-4">
            <div
                className="absolute inset-0 bg-cover bg-center filter grayscale brightness-50"
                style={{ backgroundImage: "url('https://picsum.photos/seed/hero/1920/1080')" }}
            ></div>
            <div className="absolute inset-0 bg-black/60"></div>
            
            <div className="relative z-10 animate-fade-in-up flex flex-col items-center">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-100 leading-tight">
                    Hey—I'm Shema Kevin.
                    <br />
                    A Montreal based:
                </h1>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mt-2 h-20">
                    <TypingEffect titles={titles} />
                </h2>
                <p className="mt-6 max-w-2xl mx-auto text-gray-300 text-lg sm:text-xl">
                    I organize chaos, crunch numbers, and teach machines to do the boring stuff so humans can focus on the fun parts
                </p>
                
                <div className="mt-12 w-full max-w-xs mx-auto">
                    <div className="py-4 border-t border-b border-gray-700/60">
                        <div className="flex justify-center gap-x-10">
                            {socialLinksToDisplay.map(({ name, url, icon: Icon }) => (
                                <a 
                                    key={name} 
                                    href={url} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    aria-label={name}
                                    className="text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110"
                                >
                                    <Icon className="h-6 w-6" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
