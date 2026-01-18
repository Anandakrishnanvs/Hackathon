import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export default function StudentResults() {
  const results = [
    {
      id: 'exam_125',
      title: 'Database Systems',
      date: '2026-01-15',
      score: 85,
      integrityScore: 25,
      status: 'completed',
      totalQuestions: 20,
      answered: 20,
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Exam Results</h1>
          <p className="text-gray-600 mt-1">View your exam performance and integrity scores</p>
        </div>

        <div className="space-y-4">
          {results.map((result) => (
            <Card key={result.id}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{result.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">Completed on {result.date}</p>
                </div>
                <Badge
                  variant={result.integrityScore < 30 ? 'success' : result.integrityScore < 70 ? 'warning' : 'danger'}
                >
                  Integrity: {result.integrityScore}
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Score</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{result.score}/100</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Questions Answered</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {result.answered}/{result.totalQuestions}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <Badge variant="success" className="mt-1">{result.status}</Badge>
                </div>
              </div>

              <Link
                to={`/student/results/${result.id}`}
                className="inline-block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                View Detailed Report
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

