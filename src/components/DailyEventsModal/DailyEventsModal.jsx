import React from 'react';
import { format, parseISO } from 'date-fns';
import { ko } from 'date-fns/locale';
import './DailyEventsModal.css';

export const DailyEventsModal = ({ isOpen, onClose, date, schedules, onAddEvent, onEditEvent, onRemoveEvent }) => {
  if (!isOpen) return null;

  const formattedDate = format(date, 'yyyy-MM-dd');
  const daySchedules = schedules
    .filter(s => s.date === formattedDate)
    .sort((a, b) => {
       const timeA = a.time || a.startTime || '00:00';
       const timeB = b.time || b.startTime || '00:00';
       return timeA.localeCompare(timeB);
    });

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') onClose();
  };

  const getOwnerClass = (owner) => {
    if (owner === '엄마') return 'mom';
    if (owner === '아빠') return 'dad';
    if (owner === '아기') return 'baby';
    return 'family';
  };

  const handleEdit = (e, schedule) => {
    e.stopPropagation();
    if(onEditEvent) onEditEvent(schedule);
  };

  const handleDelete = (e, schedule) => {
    e.stopPropagation();
    if (window.confirm('정말 삭제하시겠습니까?')) {
      if(onRemoveEvent) onRemoveEvent(schedule.id);
    }
  };

  return (
    <div className="modal-overlay fadeIn" onClick={handleOverlayClick}>
      <div className="modal-container daily-modal glass-panel slideUp">
        <header className="modal-header">
          <h3>{format(date, 'M월 d일 (EEEE)', { locale: ko })} 일정 📅</h3>
          <button className="btn-close" onClick={onClose}>×</button>
        </header>
        
        <div className="daily-modal-body">
          {daySchedules.length === 0 ? (
            <div className="empty-state">
              <p className="text-secondary" style={{ marginBottom: '1.5rem' }}>등록된 일정이 없습니다.</p>
              <button className="btn btn-primary hover-lift" onClick={onAddEvent}>
                + 새 일정 추가하기
              </button>
            </div>
          ) : (
            <div className="daily-events-list">
              {daySchedules.map(schedule => {
                const ownerText = schedule.owner || (schedule.category === 'mom' ? '엄마' : schedule.category === 'dad' ? '아빠' : schedule.category === 'baby' ? '아기' : '가족');
                const ownerClass = getOwnerClass(ownerText);
                
                return (
                  <div 
                    key={schedule.id} 
                    className={`upcoming-card hover-glow-${ownerClass}`}
                    onClick={(e) => handleEdit(e, schedule)}
                    style={{ marginBottom: '0.8rem' }}
                  >
                    <div className={`card-decor ${ownerClass}`}></div>
                    <div className="card-content">
                      <h4 className="card-title">{schedule.title}</h4>
                      <div className="card-meta" style={{ marginBottom: '0.4rem' }}>
                        <span className="card-time">{ownerText} &middot; {schedule.time || schedule.startTime} </span>
                      </div>
                      {schedule.memo && (
                        <p className="card-desc" style={{ marginTop: '0', whiteSpace: 'normal', maxHeight: 'max-content' }}>{schedule.memo}</p>
                      )}
                    </div>
                    <div className="card-action">
                      <button className="icon-btn edit-icon" onClick={(e) => handleEdit(e, schedule)}>✎</button>
                      <button className="icon-btn delete-icon" onClick={(e) => handleDelete(e, schedule)}>×</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {daySchedules.length > 0 && (
          <footer className="modal-footer daily-modal-footer">
            <button className="btn btn-primary hover-lift" style={{ width: '100%' }} onClick={onAddEvent}>
              + 새 일정 추가
            </button>
          </footer>
        )}
      </div>
    </div>
  );
};
