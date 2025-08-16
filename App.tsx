import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import AboutPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import ToolsPage from './pages/ToolsPage';
import ContactPage from './pages/ContactPage';

const App: React.FC = () => {
    return (
        <HashRouter>
            <div className="min-h-screen text-gray-200 font-sans">
                <main className="pb-28">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/portfolio"element={<PortfolioPage />} />
                        <Route path="/tools" element={<ToolsPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                    </Routes>
                </main>
                <BottomNav />
            </div>
        </HashRouter>
    );
};

export default App;