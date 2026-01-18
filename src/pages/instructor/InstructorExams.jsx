import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Plus, Eye } from 'lucide-react';
import { useExamStore } from '../../store/examStore';

export default function InstructorExams() {
  const { exams } = useExamStore();

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Exams</h1>
            <p className="text-gray-600 mt-1">Manage and monitor your exams</p>
          </div>
          <Link to="/instructor/exam/create">
            <Button variant="primary">
              <Plus className="h-4 w-4 mr-2" />
              Create Exam
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam) => (
            <Card key={exam.id} className="hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{exam.title}</h3>
                <Badge variant={exam.status === 'active' ? 'success' : 'default'}>
                  {exam.status}
                </Badge>
              </div>

              <div className="space-y-2 mb-4 text-sm text-gray-600">
                <p>Students: {exam.studentCount}</p>
                <p>Avg Integrity: {exam.averageIntegrityScore}</p>
                <p>Total Alerts: {exam.totalAlerts}</p>
              </div>

              <div className="flex items-center space-x-2 pt-4 border-t border-gray-200">
                <Link
                  to={`/instructor/exam/${exam.id}/monitor`}
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 text-center transition-colors"
                >
                  Monitor
                </Link>
                <Link
                  to={`/instructor/exam/${exam.id}/results`}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 text-center transition-colors flex items-center justify-center"
                >
                  <Eye className="h-4 w-4 mr-1" />
                  Results
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

