import React from 'react';
import './GNB.css';

export const GNB = ({ currentPath = 'dashboard', onOpenSettings }) => {
  return (
    <aside className="gnb-sidebar">
      <div className="gnb-logo-area">
        <h1>✨ 별똥비서</h1>
      </div>
      
      <nav className="gnb-nav">
        <button className={`gnb-nav-item hover-lift ${currentPath === 'dashboard' ? 'active' : ''}`}>
          <span className="icon">📅</span>
          대시보드
        </button>
      </nav>

      <div className="gnb-spacer"></div>

      <nav className="gnb-nav-bottom">
        <button className="gnb-nav-item hover-lift" onClick={onOpenSettings}>
          <span className="icon">⚙️</span>
          배경 / 설정
        </button>
      </nav>
    </aside>
  );
};
