import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export default function StudentHistory() {
  const history = [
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
          <h1 className="text-3xl font-bold text-gray-900">Exam History</h1>
          <p className="text-gray-600 mt-1">Complete history of all your exams</p>
        </div>

        <div className="space-y-4">
          {history.map((exam) => (
            <Card key={exam.id}>
              <div className="flex items-center justify-between">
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
                  <Badge variant="success">{exam.status}</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

