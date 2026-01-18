import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import IntegrityScoreGauge from '../../components/charts/IntegrityScoreGauge';
import TypingSpeedChart from '../../components/charts/TypingSpeedChart';
import { useExamStore } from '../../store/examStore';
import { generateTypingSpeedData, generateFocusEvents } from '../../utils/mockData';
import { Clock, AlertTriangle, Eye, Send, Flag, X } from 'lucide-react';

export default function MonitorExam() {
  const { examId } = useParams();
  const { students, updateStudents, setSelectedStudent, selectedStudent, sendWarning, flagStudent } = useExamStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [alertStream, setAlertStream] = useState([]);

  useEffect(() => {
    // Update students every 3 seconds (simulating real-time updates)
    const interval = setInterval(() => {
      updateStudents();
      
      // Add new alerts to stream
      students.forEach(student => {
        if (student.alerts && student.alerts.length > 0) {
          const latestAlert = student.alerts[0];
          if (!alertStream.find(a => a.id === latestAlert.id)) {
            setAlertStream(prev => [latestAlert, ...prev].slice(0, 50));
          }
        }
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [students, updateStudents, alertStream]);

  const activeStudents = students.filter(s => s.status === 'active');

  const getRiskLevel = (score) => {
    if (score < 30) return { level: 'safe', color: 'success' };
    if (score < 70) return { level: 'moderate', color: 'warning' };
    return { level: 'high', color: 'danger' };
  };

  const filteredStudents = activeStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = riskFilter === 'all' || 
                       (riskFilter === 'safe' && student.integrityScore < 30) ||
                       (riskFilter === 'moderate' && student.integrityScore >= 30 && student.integrityScore < 70) ||
                       (riskFilter === 'high' && student.integrityScore >= 70);
    return matchesSearch && matchesRisk;
  });

  const averageIntegrity = activeStudents.length > 0
    ? Math.round(activeStudents.reduce((sum, s) => sum + s.integrityScore, 0) / activeStudents.length)
    : 0;

  const totalAlerts = activeStudents.reduce((sum, s) => sum + s.alerts.length, 0);

  const handleViewStudent = (student) => {
    setSelectedStudent(student.id);
    setShowStudentModal(true);
  };

  const handleSendWarning = (studentId) => {
    sendWarning(studentId, 'Warning: Suspicious activity detected');
    alert('Warning sent to student');
  };

  const handleFlagStudent = (studentId) => {
    flagStudent(studentId, 'Flagged for review');
    alert('Student flagged for review');
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Live Exam Monitoring</h1>
            <p className="text-gray-600 mt-1">Exam: Introduction to Computer Science</p>
          </div>
          <Link
            to={`/instructor/exam/${examId}/results`}
            className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300"
          >
            View Results
          </Link>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Students</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{activeStudents.length}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Integrity Score</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{averageIntegrity}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Alerts</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{totalAlerts}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">High Risk Students</p>
                <p className="text-2xl font-bold text-danger mt-1">
                  {activeStudents.filter(s => s.integrityScore >= 70).length}
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Student Grid */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <Card>
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <select
                  value={riskFilter}
                  onChange={(e) => setRiskFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="all">All Risk Levels</option>
                  <option value="safe">Safe (0-30)</option>
                  <option value="moderate">Moderate (31-70)</option>
                  <option value="high">High (71-100)</option>
                </select>
              </div>
            </Card>

            {/* Student Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredStudents.map((student) => {
                const risk = getRiskLevel(student.integrityScore);
                return (
                  <Card key={student.id} className="hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={student.photo}
                          alt={student.name}
                          className="w-12 h-12 rounded-full"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900">{student.name}</h3>
                          <p className="text-sm text-gray-600">{student.studentId}</p>
                        </div>
                      </div>
                      <Badge variant={risk.color}>
                        {Math.round(student.integrityScore)}
                      </Badge>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Question</span>
                        <span className="font-medium">
                          {student.currentQuestion} / {student.totalQuestions}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Time Elapsed</span>
                        <span className="font-medium">
                          {Math.floor(student.timeElapsed / 60)}m {student.timeElapsed % 60}s
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Alerts</span>
                        <Badge variant={student.alerts.length > 0 ? 'warning' : 'success'}>
                          {student.alerts.length}
                        </Badge>
                      </div>
                    </div>

                    <button
                      onClick={() => handleViewStudent(student)}
                      className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </button>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Alert Stream */}
          <Card>
            <h3 className="font-semibold text-gray-900 mb-4">Live Alert Stream</h3>
            <div className="space-y-2 max-h-[600px] overflow-y-auto scrollbar-hide">
              {alertStream.slice(0, 20).map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border ${
                    alert.severity === 'critical'
                      ? 'bg-danger/10 border-danger'
                      : alert.severity === 'warning'
                      ? 'bg-warning/10 border-warning'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <Badge
                      variant={
                        alert.severity === 'critical'
                          ? 'danger'
                          : alert.severity === 'warning'
                          ? 'warning'
                          : 'default'
                      }
                    >
                      {alert.severity}
                    </Badge>
                    <span className="text-xs text-gray-500">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{alert.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Student Detail Modal */}
      <Modal
        isOpen={showStudentModal && selectedStudent}
        onClose={() => setShowStudentModal(false)}
        title={selectedStudent ? `Student Details: ${selectedStudent.name}` : ''}
        size="xl"
      >
        {selectedStudent && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <img
                  src={selectedStudent.photo}
                  alt={selectedStudent.name}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <h3 className="text-lg font-semibold">{selectedStudent.name}</h3>
                  <p className="text-sm text-gray-600">{selectedStudent.studentId}</p>
                </div>
              </div>
              <IntegrityScoreGauge score={selectedStudent.integrityScore} />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <h4 className="font-semibold text-gray-900 mb-4">Typing Speed (WPM)</h4>
                <TypingSpeedChart data={generateTypingSpeedData(selectedStudent.timeElapsed, 60)} />
              </Card>
              <Card>
                <h4 className="font-semibold text-gray-900 mb-4">Behavior Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg Typing Speed</span>
                    <span className="font-medium">{selectedStudent.behaviorMetrics.avgTypingSpeed} WPM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Focus Loss Count</span>
                    <span className="font-medium">{selectedStudent.behaviorMetrics.focusLossCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Copy/Paste Attempts</span>
                    <span className="font-medium">{selectedStudent.behaviorMetrics.copyPasteAttempts}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">AI Assistance Probability</span>
                    <span className="font-medium">{selectedStudent.behaviorMetrics.aiProbability}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Response Time Consistency</span>
                    <span className="font-medium">{selectedStudent.behaviorMetrics.responseTimeConsistency}%</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Alerts */}
            <Card>
              <h4 className="font-semibold text-gray-900 mb-4">Alert History</h4>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {selectedStudent.alerts.slice(0, 10).map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-3 rounded-lg border ${
                      alert.severity === 'critical'
                        ? 'bg-danger/10 border-danger'
                        : alert.severity === 'warning'
                        ? 'bg-warning/10 border-warning'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Badge
                        variant={
                          alert.severity === 'critical'
                            ? 'danger'
                            : alert.severity === 'warning'
                            ? 'warning'
                            : 'default'
                        }
                      >
                        {alert.type}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {new Date(alert.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{alert.description}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
              <Button
                variant="warning"
                onClick={() => handleSendWarning(selectedStudent.id)}
              >
                <Send className="h-4 w-4 mr-2" />
                Send Warning
              </Button>
              <Button
                variant="danger"
                onClick={() => handleFlagStudent(selectedStudent.id)}
              >
                <Flag className="h-4 w-4 mr-2" />
                Flag for Review
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </MainLayout>
  );
}

