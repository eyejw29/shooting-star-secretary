import React, { useState } from 'react';
import { 
  format, addMonths, subMonths, startOfMonth, endOfMonth, 
  startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays 
} from 'date-fns';
import { ko } from 'date-fns/locale';
import './Calendar.css';

const getOwnerClass = (owner) => {
  if (owner === '엄마') return 'mom';
  if (owner === '아빠') return 'dad';
  if (owner === '아기') return 'baby';
  return 'family';
};

export const Calendar = ({ schedules = [], onDateSelect, onEmptyDateSelect, selectedDate }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));

  const getSchedulesForDate = (date) => {
    const formattedDate = format(date, 'yyyy-MM-dd');
    return schedules.filter(s => s.date === formattedDate);
  };

  const handleCellClick = (cloneDay, daySchedules) => {
    if (daySchedules.length > 0) {
      onDateSelect(cloneDay);
    } else {
      onEmptyDateSelect(cloneDay);
    }
  };

  const renderHeader = () => (
    <div className="calendar-header">
      <button onClick={handlePrevMonth} className="btn-icon hover-lift">◀</button>
      <h3 className="calendar-month">
        {format(currentDate, 'yyyy년 M월', { locale: ko })}
      </h3>
      <button onClick={handleNextMonth} className="btn-icon hover-lift">▶</button>
    </div>
  );

  const renderDaysOfWeek = () => {
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    return (
      <div className="calendar-days-row">
        {days.map((day, idx) => (
          <div key={idx} className={`day-name ${idx === 0 ? 'text-sunday' : ''} ${idx === 6 ? 'text-saturday' : ''}`}>
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = '';

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, 'd');
        const cloneDay = day;
        
        // Use s.time or fallback to s.startTime
        const daySchedules = getSchedulesForDate(cloneDay).sort((a, b) => {
          const tA = a.time || a.startTime || '00:00';
          const tB = b.time || b.startTime || '00:00';
          return tA.localeCompare(tB);
        });
        
        const displaySchedules = daySchedules.slice(0, 2);
        const overflowCount = daySchedules.length - 2;

        days.push(
          <div
            className={`calendar-cell ${!isSameMonth(day, monthStart) ? 'disabled' : ''} 
              ${isSameDay(day, new Date()) ? 'today' : ''} 
              ${isSameDay(day, selectedDate) ? 'selected' : ''}`}
            key={day.toString()}
            onClick={() => handleCellClick(cloneDay, daySchedules)}
          >
            <span className="cell-date">{formattedDate}</span>
            <div className="cell-events">
               {displaySchedules.map(s => {
                 const ownerClass = getOwnerClass(s.owner || (s.category === 'mom' ? '엄마' : s.category === 'dad' ? '아빠' : s.category === 'baby' ? '아기' : '가족'));
                 return (
                   <div key={s.id} className={`event-pill event-${ownerClass}`}>
                     {s.title}
                   </div>
                 );
               })}
               {overflowCount > 0 && (
                 <div className="event-overflow">+{overflowCount}</div>
               )}
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(<div className="calendar-row" key={day.toString()}>{days}</div>);
      days = [];
    }
    return <div className="calendar-body">{rows}</div>;
  };

  return (
    <div className="calendar-container">
      {renderHeader()}
      {renderDaysOfWeek()}
      {renderCells()}
    </div>
  );
};
