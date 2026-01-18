import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { BookOpen, Clock, CheckCircle } from 'lucide-react';

export default function StudentDashboard() {
  const upcomingExams = [
    {
      id: 'exam_123',
      title: 'Introduction to Computer Science',
      date: '2026-01-20',
      time: '10:00 AM',
      duration: 60,
      status: 'scheduled',
    },
    {
      id: 'exam_124',
      title: 'Calculus I Final Exam',
      date: '2026-01-25',
      time: '2:00 PM',
      duration: 90,
      status: 'scheduled',
    },
  ];

  const pastExams = [
    {
      id: 'exam_125',
      title: 'Database Systems',
      date: '2026-01-15',
      score: 85,
      integrityScore: 25,
      status: 'completed',
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your exam overview.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Upcoming Exams</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{upcomingExams.length}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{pastExams.length}</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Integrity</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">28</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-warning" />
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Exams</h2>
          <div className="space-y-4">
            {upcomingExams.map((exam) => (
              <div
                key={exam.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{exam.title}</h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {exam.date} at {exam.time}
                    </span>
                    <span>Duration: {exam.duration} minutes</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant="info">{exam.status}</Badge>
                  <Link
                    to={`/student/exam/${exam.id}`}
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Start Exam
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Results</h2>
          <div className="space-y-4">
            {pastExams.map((exam) => (
              <div
                key={exam.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{exam.title}</h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <span>Completed on {exam.date}</span>
                    <span>Score: {exam.score}/100</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge
                    variant={exam.integrityScore < 30 ? 'success' : exam.integrityScore < 70 ? 'warning' : 'danger'}
                  >
                    Integrity: {exam.integrityScore}
                  </Badge>
                  <Link
                    to={`/student/results/${exam.id}`}
                    className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}

