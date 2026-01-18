import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { FileText, Users, AlertTriangle, BarChart3 } from 'lucide-react';

export default function InstructorDashboard() {
  const activeExams = [
    {
      id: 'exam_123',
      title: 'Introduction to Computer Science',
      studentCount: 15,
      averageIntegrityScore: 42,
      totalAlerts: 23,
      status: 'active',
    },
  ];

  const upcomingExams = [
    {
      id: 'exam_124',
      title: 'Calculus I Final Exam',
      date: '2026-01-25',
      time: '2:00 PM',
      studentCount: 30,
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Instructor Dashboard</h1>
          <p className="text-gray-600 mt-1">Monitor and manage your exams</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Exams</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{activeExams.length}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Students</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">45</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-success" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Alerts</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">23</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-warning" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Integrity</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">42</p>
              </div>
              <div className="w-12 h-12 bg-danger/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-danger" />
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Exams</h2>
          <div className="space-y-4">
            {activeExams.map((exam) => (
              <div
                key={exam.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{exam.title}</h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <span>{exam.studentCount} students</span>
                    <span>Avg Integrity: {exam.averageIntegrityScore}</span>
                    <span>{exam.totalAlerts} alerts</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant="info">{exam.status}</Badge>
                  <Link
                    to={`/instructor/exam/${exam.id}/monitor`}
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Monitor
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Exams</h2>
          <div className="space-y-4">
            {upcomingExams.map((exam) => (
              <div
                key={exam.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{exam.title}</h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <span>{exam.date} at {exam.time}</span>
                    <span>{exam.studentCount} students enrolled</span>
                  </div>
                </div>
                <Link
                  to={`/instructor/exam/${exam.id}/monitor`}
                  className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}

