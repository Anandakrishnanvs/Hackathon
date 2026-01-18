import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { Plus, Trash2, Save } from 'lucide-react';

export default function CreateExam() {
  const navigate = useNavigate();
  const [examData, setExamData] = useState({
    title: '',
    description: '',
    duration: 60,
    startTime: '',
    endTime: '',
    strictnessLevel: 'moderate',
    tabSwitchDetection: true,
    copyPasteMonitoring: true,
    typingPatternAnalysis: true,
    aiAssistanceDetection: true,
    autoWarnThreshold: 50,
  });

  const [questions, setQuestions] = useState([
    {
      id: 1,
      type: 'multiple_choice',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: '',
      points: 5,
    },
  ]);

  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: questions.length + 1,
        type: 'multiple_choice',
        question: '',
        options: ['', '', '', ''],
        correctAnswer: '',
        points: 5,
      },
    ]);
  };

  const handleQuestionChange = (id, field, value) => {
    setQuestions(questions.map(q => 
      q.id === id ? { ...q, [field]: value } : q
    ));
  };

  const handleRemoveQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const handleSubmit = () => {
    // In production, this would call an API
    alert('Exam created successfully!');
    navigate('/instructor/exams');
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-6xl">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create New Exam</h1>
          <p className="text-gray-600 mt-1">Configure exam settings and add questions</p>
        </div>

        {/* Exam Details */}
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Exam Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Exam Title *
              </label>
              <input
                type="text"
                value={examData.title}
                onChange={(e) => setExamData({ ...examData, title: e.target.value })}
                placeholder="e.g., Introduction to Computer Science"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={examData.description}
                onChange={(e) => setExamData({ ...examData, description: e.target.value })}
                placeholder="Exam instructions and guidelines..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration (minutes) *
                </label>
                <input
                  type="number"
                  value={examData.duration}
                  onChange={(e) => setExamData({ ...examData, duration: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date/Time
                </label>
                <input
                  type="datetime-local"
                  value={examData.startTime}
                  onChange={(e) => setExamData({ ...examData, startTime: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date/Time
                </label>
                <input
                  type="datetime-local"
                  value={examData.endTime}
                  onChange={(e) => setExamData({ ...examData, endTime: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Monitoring Settings */}
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Monitoring Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Strictness Level
              </label>
              <select
                value={examData.strictnessLevel}
                onChange={(e) => setExamData({ ...examData, strictnessLevel: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="lenient">Lenient</option>
                <option value="moderate">Moderate</option>
                <option value="strict">Strict</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Detection Features</label>
              {[
                { key: 'tabSwitchDetection', label: 'Tab Switching Detection' },
                { key: 'copyPasteMonitoring', label: 'Copy/Paste Monitoring' },
                { key: 'typingPatternAnalysis', label: 'Typing Pattern Analysis' },
                { key: 'aiAssistanceDetection', label: 'AI Assistance Detection' },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={examData[key]}
                    onChange={(e) => setExamData({ ...examData, [key]: e.target.checked })}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-gray-700">{label}</span>
                </label>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Auto-Warn Threshold (Integrity Score)
              </label>
              <input
                type="number"
                value={examData.autoWarnThreshold}
                onChange={(e) => setExamData({ ...examData, autoWarnThreshold: parseInt(e.target.value) })}
                min="0"
                max="100"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">Automatically warn students when integrity score exceeds this value</p>
            </div>
          </div>
        </Card>

        {/* Questions */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Questions ({questions.length})</h2>
            <Button onClick={handleAddQuestion} variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </Button>
          </div>

          <div className="space-y-6">
            {questions.map((q) => (
              <div key={q.id} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <Badge>Question {q.id}</Badge>
                  <button
                    onClick={() => handleRemoveQuestion(q.id)}
                    className="p-2 text-danger hover:bg-danger/10 rounded-lg"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Type
                    </label>
                    <select
                      value={q.type}
                      onChange={(e) => handleQuestionChange(q.id, 'type', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="multiple_choice">Multiple Choice</option>
                      <option value="short_answer">Short Answer</option>
                      <option value="essay">Essay</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Text
                    </label>
                    <textarea
                      value={q.question}
                      onChange={(e) => handleQuestionChange(q.id, 'question', e.target.value)}
                      placeholder="Enter your question here..."
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  {q.type === 'multiple_choice' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Options
                      </label>
                      {q.options.map((option, idx) => (
                        <input
                          key={idx}
                          type="text"
                          value={option}
                          onChange={(e) => {
                            const newOptions = [...q.options];
                            newOptions[idx] = e.target.value;
                            handleQuestionChange(q.id, 'options', newOptions);
                          }}
                          placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent mb-2"
                        />
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Correct Answer / Key
                      </label>
                      <input
                        type="text"
                        value={q.correctAnswer}
                        onChange={(e) => handleQuestionChange(q.id, 'correctAnswer', e.target.value)}
                        placeholder="Correct answer or answer key"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Points
                      </label>
                      <input
                        type="number"
                        value={q.points}
                        onChange={(e) => handleQuestionChange(q.id, 'points', parseInt(e.target.value))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4">
          <Button variant="secondary" onClick={() => navigate('/instructor/exams')}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} variant="primary">
            <Save className="h-4 w-4 mr-2" />
            Publish Exam
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}

