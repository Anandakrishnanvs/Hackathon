import { create } from 'zustand';

// Simple localStorage persist helper
const loadState = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveState = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore localStorage errors
  }
};

const storedAuth = loadState('auth-storage', { user: null, isAuthenticated: false });

export const useAuthStore = create((set) => ({
  user: storedAuth.user,
  isAuthenticated: storedAuth.isAuthenticated,
  
  login: (email, password, role) => {
    // Mock authentication - in production, this would call an API
    const users = {
      student: {
        id: 'student_001',
        name: 'John Doe',
        email: 'student@university.edu',
        role: 'student',
        studentId: 'STU0001',
      },
      instructor: {
        id: 'instructor_001',
        name: 'Dr. Jane Smith',
        email: 'instructor@university.edu',
        role: 'instructor',
      },
      admin: {
        id: 'admin_001',
        name: 'Admin User',
        email: 'admin@university.edu',
        role: 'admin',
      },
    };
    
    const user = users[role] || null;
    const state = { user, isAuthenticated: !!user };
    set(state);
    saveState('auth-storage', state);
    return user;
  },
  
  logout: () => {
    const state = { user: null, isAuthenticated: false };
    set(state);
    saveState('auth-storage', state);
  },
  
  register: (userData) => {
    // Mock registration
    const user = {
      id: `user_${Date.now()}`,
      ...userData,
    };
    const state = { user, isAuthenticated: true };
    set(state);
    saveState('auth-storage', state);
    return user;
  },
}));

