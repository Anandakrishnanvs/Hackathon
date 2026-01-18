# Intelligent Academic Integrity & Assessment Security System

A production-ready React web application for real-time exam proctoring and cheating detection. This comprehensive platform supports three user roles: Students, Instructors, and Admins.

## 🚀 Features

### Student Features
- **Lockdown Exam Interface**: Fullscreen exam mode with exit warnings
- **Multiple Question Types**: Support for multiple choice, short answer, and essay questions
- **Live Timer**: Visual countdown with time remaining display
- **Question Navigation**: Sidebar navigation for easy question browsing
- **Auto-save Indicators**: Visual feedback when answers are saved
- **Monitoring Status**: Real-time "Being Monitored" indicator with live status badge
- **Integrity Score Display**: Students can see their current integrity score
- **Warning Modals**: Alerts when suspicious behavior is detected
- **End Exam Confirmation**: Safety dialog before submitting exam

### Instructor Features
- **Live Monitoring Dashboard**: Real-time grid view of all active students
- **Student Session Cards**: Quick overview with photos, progress, integrity scores, and alert counts
- **Detailed Student View**: Comprehensive modal with:
  - Real-time typing speed charts
  - Focus timeline visualization
  - Answer modification history
  - Behavior metrics panel (typing speed, focus loss, AI probability, etc.)
  - Alert feed with severity indicators
- **Live Alert Stream**: Real-time scrolling alerts from all students
- **Quick Actions**: Send warnings, flag students, end sessions
- **Exam Configuration**: Full exam builder with question types, monitoring settings, and scheduling
- **Post-Exam Analytics**: Comprehensive results with charts, flagged students, and export options

### Admin Features
- **System Overview Dashboard**: High-level statistics and health monitoring
- **User Management**: Access to user administration
- **Analytics**: System-wide analytics and reporting
- **Settings Management**: System configuration options

## 🛠️ Technology Stack

- **React 19** - Latest React with functional components and hooks
- **React Router v7** - Client-side routing
- **Tailwind CSS 4** - Utility-first CSS framework
- **Recharts** - Data visualization library
- **Zustand** - Lightweight state management
- **Lucide React** - Beautiful icon library
- **Vite** - Fast build tool and dev server

## 📦 Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd hackathon
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 🔐 Demo Credentials

The application uses mock authentication. You can login with any email/password combination, but you must select the role:

- **Student**: Select "student" role → Redirects to `/student/dashboard`
- **Instructor**: Select "instructor" role → Redirects to `/instructor/dashboard`
- **Admin**: Select "admin" role → Redirects to `/admin/dashboard`

## 📁 Project Structure

```
src/
├── components/
│   ├── charts/          # Reusable chart components
│   │   ├── IntegrityScoreGauge.jsx
│   │   └── TypingSpeedChart.jsx
│   ├── layout/          # Layout components
│   │   ├── TopNav.jsx
│   │   ├── Sidebar.jsx
│   │   └── MainLayout.jsx
│   ├── ui/              # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Badge.jsx
│   │   └── Modal.jsx
│   └── ProtectedRoute.jsx
├── pages/
│   ├── auth/
│   │   └── Login.jsx
│   ├── student/
│   │   ├── StudentDashboard.jsx
│   │   ├── StudentExam.jsx
│   │   ├── StudentResults.jsx
│   │   └── StudentHistory.jsx
│   ├── instructor/
│   │   ├── InstructorDashboard.jsx
│   │   ├── InstructorExams.jsx
│   │   ├── CreateExam.jsx
│   │   ├── MonitorExam.jsx
│   │   └── ExamResults.jsx
│   └── admin/
│       └── AdminDashboard.jsx
├── store/
│   ├── authStore.js     # Authentication state
│   └── examStore.js     # Exam and student data state
├── utils/
│   └── mockData.js      # Mock data generators and simulators
├── App.jsx              # Main app with routing
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🎯 Key Routes

### Student Routes
- `/student/dashboard` - Student dashboard with upcoming exams
- `/student/exam/:examId` - Take exam interface
- `/student/results` - View exam results
- `/student/history` - Complete exam history

### Instructor Routes
- `/instructor/dashboard` - Instructor dashboard
- `/instructor/exams` - List of all exams
- `/instructor/exam/create` - Create new exam
- `/instructor/exam/:examId/monitor` - Live monitoring dashboard
- `/instructor/exam/:examId/results` - Exam results and analytics

### Admin Routes
- `/admin/dashboard` - Admin dashboard
- `/admin/analytics` - System analytics
- `/admin/users` - User management
- `/admin/settings` - System settings

## 🔄 Real-Time Simulation

The application includes sophisticated mock data that simulates real-time updates:

- **Student Updates**: Integrity scores, alerts, and progress update every 3 seconds
- **Live Alerts**: New alerts appear in the instructor's alert stream
- **Behavior Metrics**: Typing speed, focus events, and patterns are simulated
- **Answer History**: Tracks answer modifications over time

**Note**: In production, these would be replaced with WebSocket connections to a backend server.

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3B82F6)
- **Success/Safe**: Green (#10B981)
- **Warning**: Amber (#F59E0B)
- **Danger/High Risk**: Red (#EF4444)
- **Neutral**: Gray scale

### Typography
- Headers: Bold, clear hierarchy
- Body: Inter font family (system fallbacks)
- Monospace: For IDs and technical data

## 🔌 Backend Integration Points

The application is structured to easily integrate with a backend API. Key integration points are marked with comments:

- **Authentication**: `src/store/authStore.js` - Replace mock login with API calls
- **Student Data**: `src/store/examStore.js` - Replace mock data with WebSocket/API
- **Exam Management**: Exam CRUD operations in instructor pages
- **Real-time Updates**: Replace `updateStudents()` interval with WebSocket events

## 📊 Mock Data

The application includes 15 pre-configured mock students with varying integrity scores and behaviors. These demonstrate:
- Safe students (low integrity scores)
- Moderate risk students
- High risk students with multiple alerts
- Different behavioral patterns

## 🚦 Running the Application

1. **Development Mode**:
   ```bash
   npm run dev
   ```

2. **Production Build**:
   ```bash
   npm run build
   ```

3. **Preview Production Build**:
   ```bash
   npm run preview
   ```

## ✨ Special Features

- **Fullscreen Lock Simulation**: Detects fullscreen exit and shows warning
- **Live Score Animation**: Smooth transitions for integrity score updates
- **Auto-refresh**: Simulated updates every 3 seconds (ready for WebSocket)
- **Filtering & Search**: Filter students by risk level, search by name
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Accessibility**: Keyboard navigation and ARIA labels included
- **Loading States**: Skeleton screens and loading indicators
- **Error Handling**: Error boundaries and graceful error states

## 📝 Development Notes

- The application uses localStorage for authentication persistence (mock)
- All data is stored in Zustand state management (in-memory)
- Chart components use Recharts for responsive visualizations
- Modal components are reusable across the application
- Protected routes ensure role-based access control

## 🔮 Future Enhancements

- WebSocket integration for true real-time updates
- Backend API integration
- Database persistence
- User authentication with JWT tokens
- File upload for exam questions with images
- PDF export functionality
- Email notifications
- Video proctoring integration
- Machine learning for pattern detection

## 📄 License

This project is part of a hackathon submission. All rights reserved.

## 👥 Contributors

Built for academic integrity and assessment security.

---

**Note**: This is a demonstration application with mock data. For production use, integrate with a proper backend API and implement real authentication and data persistence.
