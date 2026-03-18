import { useState, useEffect, useCallback } from 'react';
import { scheduleService } from '../services/scheduleService';

export const useSchedules = () => {
  const [schedules, setSchedules] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bgImage, setBgImage] = useState(null);

  const fetchSchedules = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await scheduleService.getSchedules();
      setSchedules(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch schedules.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSchedules();
    const savedBg = localStorage.getItem('shooting_star_bg');
    if (savedBg) setBgImage(savedBg);
  }, [fetchSchedules]);

  const updateBgImage = (url) => {
    setBgImage(url);
    if (url) {
      localStorage.setItem('shooting_star_bg', url);
    } else {
      localStorage.removeItem('shooting_star_bg');
    }
  };

  const addSchedule = async (scheduleData) => {
    try {
      const newSchedule = await scheduleService.createSchedule(scheduleData);
      setSchedules((prev) => [...prev, newSchedule]);
      return newSchedule;
    } catch (err) {
      setError(err.message || 'Failed to add schedule.');
      throw err;
    }
  };

  const editSchedule = async (id, updates) => {
    try {
      const updatedSchedule = await scheduleService.updateSchedule(id, updates);
      setSchedules((prev) =>
        prev.map((s) => (s.id === id ? updatedSchedule : s))
      );
      return updatedSchedule;
    } catch (err) {
      setError(err.message || 'Failed to update schedule.');
      throw err;
    }
  };

  const removeSchedule = async (id) => {
    try {
      await scheduleService.deleteSchedule(id);
      setSchedules((prev) => prev.filter((s) => s.id !== id));
      return true;
    } catch (err) {
      setError(err.message || 'Failed to delete schedule.');
      throw err;
    }
  };

  return {
    schedules,
    isLoading,
    error,
    addSchedule,
    editSchedule,
    removeSchedule,
    refreshSchedules: fetchSchedules,
    bgImage,
    updateBgImage,
  };
};
