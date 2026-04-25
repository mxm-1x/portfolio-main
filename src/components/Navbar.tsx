import React from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
    activeTab: 'about' | 'projects';
    setActiveTab: (tab: 'about' | 'projects') => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
    return (
        <div className="fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4 md:px-0">
            <div className="flex items-center gap-1 md:gap-2 p-1.5 md:p-2 rounded-full bg-neutral-950/80 backdrop-blur-xl border border-neutral-800 shadow-2xl">
                <button
                    onClick={() => setActiveTab('about')}
                    className={`relative px-5 md:px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${activeTab === 'about' ? 'text-white' : 'text-neutral-400 hover:text-neutral-200'
                        }`}
                >
                    {activeTab === 'about' && (
                        <motion.div
                            layoutId="active-pill"
                            className="absolute inset-0 bg-neutral-800 rounded-full border border-neutral-700"
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                    )}
                    <span className="relative z-10">About Me</span>
                </button>

                <button
                    onClick={() => setActiveTab('projects')}
                    className={`relative px-5 md:px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${activeTab === 'projects' ? 'text-white' : 'text-neutral-400 hover:text-neutral-200'
                        }`}
                >
                    {activeTab === 'projects' && (
                        <motion.div
                            layoutId="active-pill"
                            className="absolute inset-0 bg-neutral-800 rounded-full border border-neutral-700"
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                    )}
                    <span className="relative z-10">Projects</span>
                </button>
            </div>
        </div>
    );
};

export default Navbar;
