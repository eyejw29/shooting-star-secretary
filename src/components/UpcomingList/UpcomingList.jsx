import React from 'react';
import { format, isAfter, isSameDay, parseISO, startOfDay, endOfWeek } from 'date-fns';
import { ko } from 'date-fns/locale';
import './UpcomingList.css';

export const UpcomingList = ({ schedules = [], onEdit, onRemove, onToggleStatus, onDateFocus }) => {
  const CATEGORY_KO = {
    엄마: '엄마 일정',
    아빠: '아빠 일정',
    아기: '별똥이 일정',
    가족: '가족 일정'
  };

  const today = startOfDay(new Date());
  const thisWeekEnd = endOfWeek(today, { weekStartsOn: 0 }); // Assuming Sunday start

  // Only keep future/today schedules and sort them
  const validSchedules = schedules
    .filter((s) => {
      const scheduleDate = parseISO(s.date);
      return isSameDay(scheduleDate, today) || isAfter(scheduleDate, today);
    })
    .sort((a, b) => {
      if (a.date === b.date) {
        const timeA = a.time || a.startTime || '00:00';
        const timeB = b.time || b.startTime || '00:00';
        return timeA.localeCompare(timeB);
      }
      return a.date.localeCompare(b.date);
    });

  const todayList = validSchedules.filter(s => isSameDay(parseISO(s.date), today));
  const thisWeekList = validSchedules.filter(s => isAfter(parseISO(s.date), today) && !isAfter(parseISO(s.date), thisWeekEnd));
  const upcomingList = validSchedules.filter(s => isAfter(parseISO(s.date), thisWeekEnd));

  if (validSchedules.length === 0) {
    return (
      <div className="upcoming-list empty">
        <p className="text-secondary">다가오는 일정이 없네요! 편안한 하루 보내세요 🍵</p>
      </div>
    );
  }

  const handleToggle = (e, schedule) => {
    e.stopPropagation();
    if(onToggleStatus) onToggleStatus(schedule.id, { status: schedule.status === '완료' ? '예정' : '완료' });
  };

  const handleEdit = (e, schedule) => {
    e.stopPropagation();
    if(onEdit) onEdit(schedule);
  };

  const handleDelete = (e, schedule) => {
    e.stopPropagation();
    if (window.confirm('정말 삭제하시겠습니까?')) {
      if(onRemove) onRemove(schedule.id);
    }
  };

  const getOwnerClass = (owner) => {
    if (owner === '엄마') return 'mom';
    if (owner === '아빠') return 'dad';
    if (owner === '아기') return 'baby';
    return 'family';
  };

  const renderSection = (title, list) => {
    if (list.length === 0) return null;
    return (
      <div className="upcoming-section-group">
        <h4 className="section-title">{title}</h4>
        {list.map((schedule) => {
          const isCompleted = schedule.status === '완료';
          const ownerText = schedule.owner || (schedule.category === 'mom' ? '엄마' : schedule.category === 'dad' ? '아빠' : schedule.category === 'baby' ? '아기' : '가족');
          const ownerClass = getOwnerClass(ownerText);

          return (
            <div 
              key={schedule.id} 
              className={`upcoming-card hover-lift hover-glow-${ownerClass} ${isCompleted ? 'completed' : ''}`}
              onClick={() => onDateFocus(schedule.date)}
            >
              <div className={`card-decor ${ownerClass}`}></div>
              <div className="card-content">
                <div className="card-header-row">
                  <label className="checkbox-container" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" checked={isCompleted} onChange={(e) => handleToggle(e, schedule)} />
                    <span className="checkmark"></span>
                  </label>
                  <h4 className={`card-title ${isCompleted ? 'text-strikethrough' : ''}`}>{schedule.title}</h4>
                </div>
                <div className="card-meta">
                  <span className="card-date">
                    {ownerText} &middot; {format(parseISO(schedule.date), 'M월 d일', { locale: ko })} {schedule.time || schedule.startTime}
                  </span>
                </div>
              </div>
              <div className="card-action">
                 <button className="icon-btn edit-icon" onClick={(e) => handleEdit(e, schedule)}>✎</button>
                 <button className="icon-btn delete-icon" onClick={(e) => handleDelete(e, schedule)}>×</button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="upcoming-list">
      {renderSection('오늘', todayList)}
      {renderSection('이번주', thisWeekList)}
      {renderSection('예정', upcomingList)}
    </div>
  );
};
