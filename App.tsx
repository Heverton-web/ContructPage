import React, { useState } from 'react';
import { ConfigProvider } from './ConfigContext';
import { LandingPage } from './components/LandingPage';
import { DevPanel } from './components/DevPanel';
import { Menu } from 'lucide-react';

const AppContent: React.FC = () => {
    const [isDevPanelOpen, setIsDevPanelOpen] = useState(false);

    return (
        <div className="relative">
            <LandingPage />
            
            <DevPanel 
                isOpen={isDevPanelOpen} 
                onClose={() => setIsDevPanelOpen(false)} 
            />

            {!isDevPanelOpen && (
                <button 
                    onClick={() => setIsDevPanelOpen(true)}
                    className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform z-50 group"
                    title="Open Page Builder"
                >
                    <Menu className="w-6 h-6" />
                </button>
            )}
        </div>
    );
};

const App: React.FC = () => {
    return (
        <ConfigProvider>
            <AppContent />
        </ConfigProvider>
    );
};

export default App;