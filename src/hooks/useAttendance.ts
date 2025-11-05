import { useState, useEffect } from "react";

interface AttendanceData {
  totalClasses: number;
  presentClasses: number;
  absentClasses: number;
  targetPercentage: number;
}

interface HistoryEntry {
  date: string;
  total: number;
  present: number;
  absent: number;
}

const STORAGE_KEY = "attendance-data";
const HISTORY_KEY = "attendance-history";

const defaultData: AttendanceData = {
  totalClasses: 0,
  presentClasses: 0,
  absentClasses: 0,
  targetPercentage: 75,
};

export const useAttendance = () => {
  const [attendance, setAttendance] = useState<AttendanceData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultData;
  });

  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    const saved = localStorage.getItem(HISTORY_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const updateAttendance = (updates: Partial<AttendanceData>) => {
    setAttendance(prev => {
      const newData = { ...prev, ...updates };
      
      // Add to history if total classes changed
      if (updates.totalClasses !== undefined && updates.totalClasses !== prev.totalClasses) {
        const newEntry: HistoryEntry = {
          date: new Date().toLocaleDateString(),
          total: newData.totalClasses,
          present: newData.presentClasses,
          absent: newData.absentClasses,
        };
        setHistory(prevHistory => [...prevHistory, newEntry]);
      }
      
      return newData;
    });
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return {
    attendance,
    history,
    updateAttendance,
    clearHistory,
  };
};
