import React, { useRef } from 'react';
import { useSchedules } from '../../hooks/useSchedules';
import './SettingsModal.css';

export const SettingsModal = ({ isOpen, onClose }) => {
  const { bgImage, updateBgImage } = useSchedules();
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('이미지 파일 크기는 5MB 이하여야 합니다.');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        updateBgImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearBackground = () => {
    updateBgImage(null);
  };

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') onClose();
  };

  return (
    <div className="modal-overlay fadeIn" onClick={handleOverlayClick}>
      <div className="modal-container glass-panel slideUp settings-modal">
        <header className="modal-header">
          <h3>설정 옵션 ⚙️</h3>
          <button className="btn-close" onClick={onClose}>×</button>
        </header>

        <div className="modal-body">
          <section className="settings-section">
            <h4>배경화면 커스텀 (프리미엄 감성)</h4>
            <p className="text-secondary text-sm mb-3">
              업무 중에도 힐링할 수 있도록 가족사진이나 예쁜 배경을 설정해보세요.
              자동으로 글래스 투명도와 다크 모드 오버레이가 최적화되어 텍스트 가독성을 유지해줍니다.
            </p>

            <div className="bg-preview-container">
              {bgImage ? (
                <div className="bg-preview" style={{ backgroundImage: `url(${bgImage})` }}>
                  <div className="bg-preview-overlay">
                    <span className="preview-text">가독성 테스트</span>
                  </div>
                </div>
              ) : (
                <div className="bg-preview empty">
                  <span className="text-secondary">기본 다크 테마</span>
                </div>
              )}
            </div>

            <input 
              type="file" 
              accept="image/*" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleFileChange} 
            />

            <div className="settings-actions">
              <button 
                className="btn btn-primary hover-lift" 
                onClick={() => fileInputRef.current?.click()}
              >
                이미지 업로드
              </button>
              {bgImage && (
                <button className="btn btn-secondary hover-lift" onClick={clearBackground}>
                  기본 테마로 복구
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
