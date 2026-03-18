import React, { useState } from 'react';
import { GNB } from '../GNB/GNB';
import { SettingsModal } from '../SettingsModal/SettingsModal';
import { useSchedules } from '../../hooks/useSchedules';
import './Layout.css';

export const Layout = ({ children }) => {
  const { bgImage } = useSchedules();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="layout-container">
      {/* Background Layer (Blur + Dark Overlay applied here via CSS) */}
      <div 
        className="layout-background-layer"
        style={bgImage ? { '--user-bg-image': `url(${bgImage})` } : {}}
      ></div>

      {/* Main App Glass Container */}
      <div className="layout-app-glass glass-panel">
        
        <GNB currentPath="dashboard" onOpenSettings={() => setIsSettingsOpen(true)} />

        {/* Main Content Area */}
        <main className="layout-content-area">
          {children}
        </main>

      </div>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </div>
  );
};
