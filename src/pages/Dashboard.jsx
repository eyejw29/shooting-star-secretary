import React, { useState } from 'react';
import { Calendar } from '../components/Calendar/Calendar';
import { ScheduleModal } from '../components/ScheduleModal/ScheduleModal';
import { UpcomingList } from '../components/UpcomingList/UpcomingList';
import { DailyEventsModal } from '../components/DailyEventsModal/DailyEventsModal';
import { useSchedules } from '../hooks/useSchedules';
import './Dashboard.css';

export const Dashboard = () => {
  const { schedules, addSchedule, editSchedule, removeSchedule } = useSchedules();
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // Modals state
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isDailyModalOpen, setIsDailyModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setIsDailyModalOpen(true);
  };

  const handleEmptyDateSelect = (date) => {
    setSelectedDate(date);
    setEditingSchedule(null);
    setIsScheduleModalOpen(true);
  };

  const handleOpenNewModal = () => {
    setEditingSchedule(null);
    setIsScheduleModalOpen(true);
  };

  const handleOpenNewModalForDate = (date) => {
    setSelectedDate(date);
    setEditingSchedule(null);
    setIsDailyModalOpen(false);
    setIsScheduleModalOpen(true);
  };

  const handleEditSchedule = (schedule) => {
    setEditingSchedule(schedule);
    setIsDailyModalOpen(false);
    setIsScheduleModalOpen(true);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h2>안녕하세요, 으나님! 👋</h2>
          <p className="dashboard-subtitle">오늘도 힘찬 하루 보내세요.</p>
        </div>
        <button className="btn btn-primary hover-lift" onClick={handleOpenNewModal}>
          + 새 일정 추가
        </button>
      </header>

      <div className="dashboard-grid">
        <section className="dashboard-section upcoming-section glass-panel">
          <h3>일정 목록</h3>
          <UpcomingList schedules={schedules} onEdit={handleEditSchedule} onRemove={removeSchedule} onToggleStatus={editSchedule} onDateFocus={(dateStr) => setSelectedDate(new Date(dateStr))} />
        </section>

        <section className="dashboard-section calendar-section glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
          <Calendar 
            schedules={schedules} 
            onDateSelect={handleDateSelect} 
            onEmptyDateSelect={handleEmptyDateSelect}
            selectedDate={selectedDate} 
          />
        </section>
      </div>

      <DailyEventsModal
        isOpen={isDailyModalOpen}
        onClose={() => setIsDailyModalOpen(false)}
        date={selectedDate}
        schedules={schedules}
        onAddEvent={() => handleOpenNewModalForDate(selectedDate)}
        onEditEvent={handleEditSchedule}
        onRemoveEvent={removeSchedule}
      />

      <ScheduleModal 
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        selectedDate={selectedDate}
        editingSchedule={editingSchedule}
        onAdd={addSchedule}
        onEdit={editSchedule}
        onRemove={removeSchedule}
      />
    </div>
  );
};
