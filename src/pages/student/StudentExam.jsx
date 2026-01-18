import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import { Clock, AlertTriangle, Save, CheckCircle, Monitor } from 'lucide-react';

export default function StudentExam() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(3600); // 60 minutes
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState({});
  const [integrityScore, setIntegrityScore] = useState(25);
  const [showWarning, setShowWarning] = useState(false);
  const [showExitWarning, setShowExitWarning] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const totalQuestions = 20;
  const questions = Array.from({ length: totalQuestions }, (_, i) => ({
    id: i + 1,
    type: i % 3 === 0 ? 'essay' : i % 2 === 0 ? 'short_answer' : 'multiple_choice',
    question: `Question ${i + 1}: ${i % 3 === 0 ? 'Explain the concept of...' : i % 2 === 0 ? 'What is the answer to...' : 'Select the correct option:'}`,
    options: i % 2 === 0 ? null : ['Option A', 'Option B', 'Option C', 'Option D'],
  }));

  useEffect(() => {
    // Request fullscreen on mount
    requestFullscreen();

    // Timer countdown
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Simulate integrity score updates
    const integrityTimer = setInterval(() => {
      setIntegrityScore((prev) => Math.max(20, Math.min(50, prev + (Math.random() - 0.5) * 2)));
    }, 5000);

    // Simulate warnings
    const warningTimer = setInterval(() => {
      if (integrityScore > 40 && Math.random() > 0.8) {
        setShowWarning(true);
      }
    }, 10000);

    // Monitor fullscreen changes
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
      if (!document.fullscreenElement) {
        setShowExitWarning(true);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        setShowExitWarning(true);
      }
    });

    return () => {
      clearInterval(timer);
      clearInterval(integrityTimer);
      clearInterval(warningTimer);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const requestFullscreen = async () => {
    try {
      await document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } catch (err) {
      console.log('Fullscreen not supported');
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    if (window.confirm('Are you sure you want to submit your exam?')) {
      navigate('/student/results');
    }
  };

  const getIntegrityColor = (score) => {
    if (score < 30) return 'success';
    if (score < 70) return 'warning';
    return 'danger';
  };

  const currentQuestionData = questions[currentQuestion - 1];

  return (
    <MainLayout>
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Introduction to Computer Science</h1>
              <p className="text-gray-600 mt-1">Exam ID: {examId}</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleSubmit}
                className="flex items-center px-4 py-2 bg-success text-white rounded-lg hover:bg-success/90 transition-colors"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                <span>Submit</span>
              </button>
              <div className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg">
                <Monitor className="h-5 w-5 text-success" />
                <span className="text-sm font-medium text-gray-700">Being Monitored</span>
                <div className="w-2 h-2 bg-success rounded-full animate-pulse ml-2"></div>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-lg">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-lg font-bold text-primary">{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            {/* Main Content */}
            <div className="flex-1">
              <Card>
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">
                      Question {currentQuestion} of {totalQuestions}
                    </h2>
                    <Badge variant={getIntegrityColor(integrityScore)}>
                      Integrity Score: {Math.round(integrityScore)}
                    </Badge>
                  </div>

                  {isSaving && (
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Save className="h-4 w-4 mr-1 animate-spin" />
                      Saving...
                    </div>
                  )}
                </div>

                <div className="mb-6">
                  <p className="text-lg text-gray-900 mb-6">{currentQuestionData.question}</p>

                  {currentQuestionData.type === 'multiple_choice' ? (
                    <div className="space-y-3">
                      {currentQuestionData.options.map((option, idx) => (
                        <label
                          key={idx}
                          className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary transition-colors"
                        >
                          <input
                            type="radio"
                            name={`question-${currentQuestion}`}
                            value={option}
                            checked={answers[currentQuestion] === option}
                            onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                            className="mr-3"
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  ) : currentQuestionData.type === 'short_answer' ? (
                    <textarea
                      value={answers[currentQuestion] || ''}
                      onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                      placeholder="Type your answer here..."
                      className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                      rows={5}
                    />
                  ) : (
                    <textarea
                      value={answers[currentQuestion] || ''}
                      onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                      placeholder="Type your essay answer here..."
                      className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                      rows={10}
                    />
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setCurrentQuestion(Math.max(1, currentQuestion - 1))}
                    disabled={currentQuestion === 1}
                    className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  {currentQuestion < totalQuestions ? (
                    <button
                      onClick={() => setCurrentQuestion(Math.min(totalQuestions, currentQuestion + 1))}
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      className="px-6 py-2 bg-success text-white rounded-lg hover:bg-success/90 flex items-center"
                    >
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Submit Exam
                    </button>
                  )}
                </div>
              </Card>
            </div>

            {/* Question Navigator */}
            <div className="w-64">
              <Card>
                <h3 className="font-semibold text-gray-900 mb-4">Question Navigator</h3>
                <div className="grid grid-cols-5 gap-2">
                  {questions.map((q) => (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQuestion(q.id)}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${currentQuestion === q.id
                          ? 'bg-primary text-white'
                          : answers[q.id]
                            ? 'bg-success/20 text-success border-2 border-success'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                      {q.id}
                    </button>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Warning Modal */}
      <Modal
        isOpen={showWarning}
        onClose={() => setShowWarning(false)}
        title="Suspicious Activity Detected"
        size="sm"
      >
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-6 w-6 text-warning mt-0.5" />
          <div>
            <p className="text-gray-700">
              We've detected some unusual activity in your exam session. Please ensure you're following
              all exam guidelines.
            </p>
            <button
              onClick={() => setShowWarning(false)}
              className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              Understood
            </button>
          </div>
        </div>
      </Modal>

      {/* Exit Warning Modal */}
      <Modal
        isOpen={showExitWarning}
        onClose={() => {
          setShowExitWarning(false);
          requestFullscreen();
        }}
        title="Fullscreen Required"
        size="sm"
      >
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-6 w-6 text-danger mt-0.5" />
          <div>
            <p className="text-gray-700">
              The exam must be taken in fullscreen mode. Please return to fullscreen to continue.
            </p>
            <button
              onClick={() => {
                requestFullscreen();
                setShowExitWarning(false);
              }}
              className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              Return to Fullscreen
            </button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
}

