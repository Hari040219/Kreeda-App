import { useState, useEffect, useCallback } from 'react';
import { getDb } from '../database/Database';
import { Student } from '../models';
import { useAuth } from './AuthContext';

export const useStudents = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();

  const fetchStudents = useCallback(async () => {
    if (!user?.id) return;
    setIsLoading(true);
    const db = await getDb();
    const result = await db.getAllAsync<Student>(
      'SELECT * FROM students WHERE createdByTeacherId = ? ORDER BY createdAt DESC',
      [user.id]
    );
    setStudents(result);
    setIsLoading(false);
  }, [user?.id]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const addStudent = async (student: Omit<Student, 'id' | 'createdByTeacherId' | 'createdAt'>) => {
    if (!user?.id) return false;
    const db = await getDb();
    try {
      await db.runAsync(
        `INSERT INTO students (
          fullName, age, gender, classGrade, semester, section, rollNumber, usn, college, 
          primarySport, secondarySport, height, weight, bmi, guardianName, guardianContact, 
          address, medicalNotes, createdByTeacherId, createdAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          student.fullName, student.age, student.gender, student.classGrade, student.semester || null, 
          student.section, student.rollNumber, student.usn || null, student.college || null, 
          student.primarySport, student.secondarySport || null, student.height, student.weight, 
          student.bmi, student.guardianName, student.guardianContact, student.address, 
          student.medicalNotes || null, user.id, Date.now()
        ]
      );
      await fetchStudents();
      return true;
    } catch (e) {
      console.error('Failed to add student', e);
      return false;
    }
  };

  return { students, isLoading, fetchStudents, addStudent };
};

export const useStudentProfile = (studentId: number) => {
  const [student, setStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchProfile = useCallback(async () => {
    if (!studentId) return;
    setIsLoading(true);
    const db = await getDb();
    const result = await db.getFirstAsync<Student>(
      'SELECT * FROM students WHERE id = ?',
      [studentId]
    );
    setStudent(result);
    setIsLoading(false);
  }, [studentId]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return { student, isLoading, fetchProfile };
};
