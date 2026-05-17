import { useState, useEffect, useCallback } from 'react';
import { getDb } from '../database/Database';
import { Performance } from '../models';

export const usePerformance = (studentId?: number) => {
  const [records, setRecords] = useState<Performance[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchRecords = useCallback(async () => {
    if (!studentId) return;
    setIsLoading(true);
    const db = await getDb();
    const result = await db.getAllAsync<Performance>(
      'SELECT * FROM performance_records WHERE studentId = ? ORDER BY date ASC',
      [studentId]
    );
    setRecords(result);
    setIsLoading(false);
  }, [studentId]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const addPerformance = async (record: Omit<Performance, 'id'>) => {
    const db = await getDb();
    try {
      await db.runAsync(
        'INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date, remarks) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [record.studentId, record.testType, record.value, record.unit, record.attemptNumber, record.date, record.remarks || null]
      );
      await fetchRecords();
      return true;
    } catch (e) {
      console.error('Failed to add performance record', e);
      return false;
    }
  };

  return { records, isLoading, fetchRecords, addPerformance };
};
