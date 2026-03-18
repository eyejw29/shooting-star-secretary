import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'shooting_star_schedules';

// Helper to simulate network delay for future DB migration realism
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const scheduleService = {
  /**
   * Fetch all schedules
   * @returns {Promise<Array>} Array of schedule objects
   */
  getSchedules: async () => {
    await delay(300); // Simulate API call network delay
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading schedules:', error);
      return [];
    }
  },

  /**
   * Create a new schedule
   * @param {Object} scheduleData - Omit id, createdAt, updatedAt
   * @returns {Promise<Object>} The created schedule
   */
  createSchedule: async (scheduleData) => {
    await delay(300);
    const schedules = await scheduleService.getSchedules();
    
    const newSchedule = {
      ...scheduleData,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    schedules.push(newSchedule);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schedules));
    
    return newSchedule;
  },

  /**
   * Update an existing schedule
   * @param {string} id - The ID of the schedule to update
   * @param {Object} updates - Fields to update
   * @returns {Promise<Object>} The updated schedule
   */
  updateSchedule: async (id, updates) => {
    await delay(300);
    const schedules = await scheduleService.getSchedules();
    
    const index = schedules.findIndex((s) => s.id === id);
    if (index === -1) throw new Error(`Schedule with id ${id} not found.`);
    
    const updatedSchedule = {
      ...schedules[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    schedules[index] = updatedSchedule;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schedules));
    
    return updatedSchedule;
  },

  /**
   * Delete a schedule
   * @param {string} id - The ID of the schedule to delete
   * @returns {Promise<boolean>} Success status
   */
  deleteSchedule: async (id) => {
    await delay(300);
    const schedules = await scheduleService.getSchedules();
    
    const filteredSchedules = schedules.filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredSchedules));
    
    return true;
  }
};
