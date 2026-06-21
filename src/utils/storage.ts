import type { AppState } from '../types/store';
import { getInitialState } from './seedData';

const LOCAL_STORAGE_KEY = 'prep_tracker_state_v1';

export const loadState = (): AppState => {
  try {
    const serializedState = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (serializedState === null) {
      const initialState = getInitialState();
      saveState(initialState);
      return initialState;
    }
    const parsed = JSON.parse(serializedState) as AppState;
    // Basic structural validation check (ensure fields exist)
    if (!parsed.phases || !parsed.topics || !parsed.leetcodeProblems || !parsed.applications) {
      throw new Error('Invalid state structure');
    }
    // Backward compatibility initialization
    if (!parsed.dailyStudyLogs) {
      parsed.dailyStudyLogs = [];
    }
    return parsed;
  } catch (error) {
    console.error('Error loading state from localStorage:', error);
    const initialState = getInitialState();
    saveState(initialState);
    return initialState;
  }
};

export const saveState = (state: AppState): void => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(LOCAL_STORAGE_KEY, serializedState);
  } catch (error) {
    console.error('Error saving state to localStorage:', error);
  }
};

export const resetState = (): AppState => {
  const initialState = getInitialState();
  saveState(initialState);
  return initialState;
};

export const exportStateAsJSON = (state: AppState): void => {
  try {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `prep_tracker_backup_${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  } catch (error) {
    console.error('Error exporting data:', error);
  }
};
