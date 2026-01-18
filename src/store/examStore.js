import { create } from 'zustand';
import { mockStudents, updateStudentData, generateExam } from '../utils/mockData';

export const useExamStore = create((set, get) => ({
  students: mockStudents,
  exams: [
    generateExam(123, 'Introduction to Computer Science'),
    generateExam(124, 'Calculus I Final Exam'),
    generateExam(125, 'Database Systems'),
  ],
  activeExam: null,
  selectedStudent: null,
  
  setActiveExam: (examId) => set({ activeExam: examId }),
  
  setSelectedStudent: (studentId) => {
    const student = get().students.find(s => s.id === studentId);
    set({ selectedStudent: student || null });
  },
  
  updateStudents: () => {
    set((state) => ({
      students: state.students.map(updateStudentData),
    }));
  },
  
  sendWarning: (studentId, message) => {
    // In production, this would call an API
    console.log('Sending warning to', studentId, message);
  },
  
  flagStudent: (studentId, reason) => {
    // In production, this would call an API
    console.log('Flagging student', studentId, reason);
  },
  
  endSession: (studentId) => {
    // In production, this would call an API
    set((state) => ({
      students: state.students.map(s =>
        s.id === studentId ? { ...s, status: 'ended' } : s
      ),
    }));
  },
}));

