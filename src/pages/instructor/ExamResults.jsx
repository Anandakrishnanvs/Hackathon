import { useParams, Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { useExamStore } from '../../store/examStore';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, AlertTriangle } from 'lucide-react';

export default function ExamResults() {
  const { examId } = useParams();
  const { students } = useExamStore();

  const completedStudents = students.filter(s => s.status === 'ended' || s.status === 'completed');

  const integrityDistribution = [
    { range: '0-30', count: completedStudents.filter(s => s.integrityScore < 30).length, color: '#10B981' },
    { range: '31-70', count: completedStudents.filter(s => s.integrityScore >= 30 && s.integrityScore < 70).length, color: '#F59E0B' },
    { range: '71-100', count: completedStudents.filter(s => s.integrityScore >= 70).length, color: '#EF4444' },
  ];

  const violationTypes = [
    { type: 'Tab Switch', count: completedStudents.reduce((sum, s) => sum + s.alerts.filter(a => a.type === 'tab_switch').length, 0) },
    { type: 'Copy/Paste', count: completedStudents.reduce((sum, s) => sum + s.alerts.filter(a => a.type === 'copy_paste').length, 0) },
    { type: 'Inactivity', count: completedStudents.reduce((sum, s) => sum + s.alerts.filter(a => a.type === 'inactivity').length, 0) },
    { type: 'Rapid Changes', count: completedStudents.reduce((sum, s) => sum + s.alerts.filter(a => a.type === 'rapid_change').length, 0) },
    { type: 'Pattern Anomaly', count: completedStudents.reduce((sum, s) => sum + s.alerts.filter(a => a.type === 'pattern_anomaly').length, 0) },
  ];

  const flaggedStudents = completedStudents.filter(s => s.integrityScore >= 70);

  const averageIntegrity = completedStudents.length > 0
    ? Math.round(completedStudents.reduce((sum, s) => sum + s.integrityScore, 0) / completedStudents.length)
    : 0;

  const totalAlerts = completedStudents.reduce((sum, s) => sum + s.alerts.length, 0);

  const handleExport = (format) => {
    // In production, this would generate and download the file
    alert(`Exporting results as ${format}...`);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Exam Results</h1>
            <p className="text-gray-600 mt-1">Exam: Introduction to Computer Science</p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleExport('PDF')}
              className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 flex items-center"
            >
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </button>
            <button
              onClick={() => handleExport('CSV')}
              className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 flex items-center"
            >
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <div>
              <p className="text-sm text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{completedStudents.length}</p>
            </div>
          </Card>
          <Card>
            <div>
              <p className="text-sm text-gray-600">Avg Integrity Score</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{averageIntegrity}</p>
            </div>
          </Card>
          <Card>
            <div>
              <p className="text-sm text-gray-600">Total Alerts</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{totalAlerts}</p>
            </div>
          </Card>
          <Card>
            <div>
              <p className="text-sm text-gray-600">Flagged Students</p>
              <p className="text-2xl font-bold text-danger mt-1">{flaggedStudents.length}</p>
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-semibold text-gray-900 mb-4">Integrity Score Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={integrityDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="range" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip />
                <Bar dataKey="count" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h3 className="font-semibold text-gray-900 mb-4">Violation Types</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={violationTypes}
                  dataKey="count"
                  nameKey="type"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {violationTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Flagged Students */}
        {flaggedStudents.length > 0 && (
          <Card>
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <AlertTriangle className="h-5 w-5 text-danger mr-2" />
              Flagged Students ({flaggedStudents.length})
            </h3>
            <div className="space-y-4">
              {flaggedStudents.map((student) => (
                <div
                  key={student.id}
                  className="p-4 border border-danger/20 bg-danger/5 rounded-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={student.photo}
                        alt={student.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <h4 className="font-medium text-gray-900">{student.name}</h4>
                        <p className="text-sm text-gray-600">{student.studentId}</p>
                      </div>
                    </div>
                    <Badge variant="danger">Integrity: {Math.round(student.integrityScore)}</Badge>
                  </div>
                  <div className="mt-3 text-sm text-gray-700">
                    <p>Total Alerts: {student.alerts.length}</p>
                    <p className="mt-1">Most common violation: {student.alerts[0]?.type || 'N/A'}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Student Performance Table */}
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Student Performance</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Integrity Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Alerts
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {completedStudents.map((student) => (
                  <tr key={student.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={student.photo}
                          alt={student.name}
                          className="w-10 h-10 rounded-full mr-3"
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{student.name}</div>
                          <div className="text-sm text-gray-500">{student.studentId}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge
                        variant={
                          student.integrityScore < 30
                            ? 'success'
                            : student.integrityScore < 70
                            ? 'warning'
                            : 'danger'
                        }
                      >
                        {Math.round(student.integrityScore)}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {student.alerts.length}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={student.status === 'completed' ? 'success' : 'default'}>
                        {student.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link
                        to={`/instructor/student/${student.id}/report`}
                        className="text-primary hover:text-primary/80"
                      >
                        View Report
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}

