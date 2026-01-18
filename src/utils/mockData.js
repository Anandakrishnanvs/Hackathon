// Mock data generators for simulating real-time exam proctoring

// Generate random student data
export const generateStudent = (id, name, examId) => {
  const baseScore = Math.floor(Math.random() * 100);
  return {
    id: `student_${id}`,
    name,
    email: `${name.toLowerCase().replace(/\s+/g, '.')}@university.edu`,
    studentId: `STU${String(id).padStart(4, '0')}`,
    examId,
    startTime: new Date(Date.now() - Math.random() * 3600000).toISOString(),
    currentQuestion: Math.floor(Math.random() * 20) + 1,
    totalQuestions: 20,
    integrityScore: baseScore,
    alerts: generateAlerts(baseScore),
    behaviorMetrics: {
      avgTypingSpeed: Math.floor(Math.random() * 80) + 20,
      focusLossCount: Math.floor(Math.random() * 10),
      copyPasteAttempts: Math.floor(Math.random() * 3),
      aiProbability: Math.floor(Math.random() * 50),
      responseTimeConsistency: Math.floor(Math.random() * 40) + 60,
    },
    answers: generateAnswers(20),
    status: 'active',
    timeElapsed: Math.floor(Math.random() * 3600),
    photo: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
  };
};

// Generate alerts based on integrity score
const generateAlerts = (baseScore) => {
  const alerts = [];
  const alertCount = baseScore > 50 ? Math.floor(baseScore / 20) : Math.floor(baseScore / 40);
  
  const types = ['tab_switch', 'copy_paste', 'inactivity', 'rapid_change', 'pattern_anomaly'];
  const severities = ['info', 'warning', 'critical'];
  
  for (let i = 0; i < alertCount; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const severity = baseScore > 70 ? 'critical' : baseScore > 40 ? 'warning' : 'info';
    
    alerts.push({
      id: `alert_${Date.now()}_${i}`,
      type,
      severity,
      timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
      description: getAlertDescription(type),
    });
  }
  
  return alerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

const getAlertDescription = (type) => {
  const descriptions = {
    tab_switch: 'Student switched tabs for 12 seconds',
    copy_paste: 'Copy/paste operation detected',
    inactivity: 'Prolonged inactivity detected (45 seconds)',
    rapid_change: 'Multiple rapid answer changes detected',
    pattern_anomaly: 'Unusual typing pattern detected',
  };
  return descriptions[type] || 'Suspicious activity detected';
};

// Generate answer history
const generateAnswers = (questionCount) => {
  const answers = [];
  for (let i = 1; i <= questionCount; i++) {
    answers.push({
      questionId: `q${i}`,
      questionType: i % 3 === 0 ? 'essay' : i % 2 === 0 ? 'short_answer' : 'multiple_choice',
      history: [
        {
          content: i % 3 === 0 ? 'Initial essay answer...' : 'Option A',
          timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
          wordCount: i % 3 === 0 ? 15 : 0,
        },
      ],
    });
  }
  return answers;
};

// Generate typing speed data over time
export const generateTypingSpeedData = (duration = 3600, interval = 60) => {
  const data = [];
  const baseSpeed = Math.floor(Math.random() * 40) + 40;
  
  for (let i = 0; i < duration; i += interval) {
    const variance = (Math.random() - 0.5) * 30;
    data.push({
      time: i,
      wpm: Math.max(0, Math.floor(baseSpeed + variance)),
      timestamp: new Date(Date.now() - (duration - i) * 1000).toISOString(),
    });
  }
  
  return data;
};

// Generate focus timeline events
export const generateFocusEvents = (duration = 3600) => {
  const events = [];
  const eventCount = Math.floor(Math.random() * 10) + 2;
  
  for (let i = 0; i < eventCount; i++) {
    events.push({
      type: Math.random() > 0.5 ? 'blur' : 'focus',
      timestamp: new Date(Date.now() - Math.random() * duration * 1000).toISOString(),
      duration: Math.floor(Math.random() * 30000),
    });
  }
  
  return events.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
};

// Mock students for demo
export const mockStudents = [
  generateStudent(1, 'John Doe', 'exam_123'),
  generateStudent(2, 'Jane Smith', 'exam_123'),
  generateStudent(3, 'Bob Johnson', 'exam_123'),
  generateStudent(4, 'Alice Williams', 'exam_123'),
  generateStudent(5, 'Charlie Brown', 'exam_123'),
  generateStudent(6, 'Diana Prince', 'exam_123'),
  generateStudent(7, 'Edward Norton', 'exam_123'),
  generateStudent(8, 'Fiona Apple', 'exam_123'),
  generateStudent(9, 'George Washington', 'exam_123'),
  generateStudent(10, 'Helen Troy', 'exam_123'),
  generateStudent(11, 'Isaac Newton', 'exam_123'),
  generateStudent(12, 'Julia Roberts', 'exam_123'),
  generateStudent(13, 'Kevin Hart', 'exam_123'),
  generateStudent(14, 'Luna Lovegood', 'exam_123'),
  generateStudent(15, 'Michael Jordan', 'exam_123'),
];

// Simulate real-time updates
export const updateStudentData = (student) => {
  // Randomly update integrity score
  const scoreChange = (Math.random() - 0.5) * 10;
  const newScore = Math.max(0, Math.min(100, student.integrityScore + scoreChange));
  
  // Occasionally add new alerts
  let newAlerts = [...student.alerts];
  if (Math.random() > 0.7 && newScore > 30) {
    const alertType = ['tab_switch', 'inactivity', 'rapid_change'][Math.floor(Math.random() * 3)];
    newAlerts.unshift({
      id: `alert_${Date.now()}`,
      type: alertType,
      severity: newScore > 70 ? 'critical' : 'warning',
      timestamp: new Date().toISOString(),
      description: getAlertDescription(alertType),
    });
  }
  
  // Update progress
  const currentQuestion = student.currentQuestion < student.totalQuestions 
    ? (Math.random() > 0.9 ? student.currentQuestion + 1 : student.currentQuestion)
    : student.currentQuestion;
  
  return {
    ...student,
    integrityScore: Math.round(newScore * 10) / 10,
    alerts: newAlerts.slice(0, 50), // Keep last 50 alerts
    currentQuestion,
    timeElapsed: student.timeElapsed + 3, // Increment by 3 seconds (update interval)
  };
};

// Generate exam data
export const generateExam = (id, title) => ({
  id: `exam_${id}`,
  title,
  description: `This is a comprehensive exam covering ${title}`,
  duration: 3600, // 1 hour in seconds
  startTime: new Date().toISOString(),
  endTime: new Date(Date.now() + 86400000).toISOString(),
  totalQuestions: 20,
  totalPoints: 100,
  status: 'active',
  studentCount: mockStudents.length,
  averageIntegrityScore: Math.floor(Math.random() * 30) + 35,
  totalAlerts: Math.floor(Math.random() * 100) + 50,
});

