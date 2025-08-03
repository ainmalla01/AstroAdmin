import React, { useState } from 'react';
import { CheckCircle, Circle, Trash2, User } from 'lucide-react';

function Reports() {
  const [feedbackList, setFeedbackList] = useState([
    {
      id: 'mock-1',
      userId: 'mockuser-12345',
      message: 'The app is great, but the font size is a bit small on mobile.',
      status: 'unread',
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: 'mock-2',
      userId: 'anotheruser-67890',
      message: 'I love the new dark mode feature!',
      status: 'read',
      timestamp: new Date(Date.now() - 7200000),
    },
    {
      id: 'mock-3',
      userId: 'testuser-abcde',
      message: 'Could you add an export to PDF option for reports?',
      status: 'unread',
      timestamp: new Date(Date.now() - 10800000),
    },
    {
      id: 'mock-4',
      userId: 'devuser-fghij',
      message: 'The performance has improved significantly in the latest update.',
      status: 'read',
      timestamp: new Date(Date.now() - 14400000),
    }
  ]);

  const currentUserId = 'design-user-123';

  const handleToggleStatus = (feedbackId, currentStatus) => {
    setFeedbackList(prev =>
      prev.map(f =>
        f.id === feedbackId ? { ...f, status: currentStatus === 'unread' ? 'read' : 'unread' } : f
      )
    );
  };

  const handleDeleteFeedback = (feedbackId) => {
    if (window.confirm("Are you sure you want to delete this feedback?")) {
      setFeedbackList(prev => prev.filter(f => f.id !== feedbackId));
    }
  };

  return (
    <div className="h-screen  from-blue-50 to-indigo-100 p-2 font-sans flex flex-col items-center">
      <header className="w-full max-w-4xl bg-white shadow-lg rounded-xl p-6 mb-2 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">User Feedback Report</h1>
        <p className="text-gray-600 text-lg">Manage and review feedback from your users.</p>
        {/* {currentUserId && (
          <p className="text-sm text-gray-500 mt-2 flex items-center justify-center">
            <User className="w-4 h-4 mr-1" />
            Your User ID:
            <span className="font-mono ml-1 text-blue-600 break-all">{currentUserId}</span>
          </p>
        )} */}
      </header>
<section className="w-full max-w-4xl bg-white shadow-lg rounded-xl p-8">
  <h2 className="text-2xl font-bold text-gray-800 mb-4">
    User Feedback ({feedbackList.length})
  </h2>
  {feedbackList.length === 0 ? (
    <p className="text-gray-600 text-center py-8">No feedback submitted yet.</p>
  ) : (
    <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
      <ul className="space-y-4">
        {feedbackList.map(feedback => (
          <li
            key={feedback.id}
            className={`flex flex-col sm:flex-row items-start sm:items-center p-4 rounded-lg shadow-sm border-l-4 transition ${
              feedback.status === 'read' ? 'bg-gray-50 border-gray-300' : 'bg-blue-50 border-blue-500'
            }`}
          >
            <div className="flex-grow mr-4 mb-2 sm:mb-0">
              <p className="text-sm text-gray-500 flex items-center mb-1">
                <User className="w-3 h-3 mr-1" />
                <span className="font-mono text-xs break-all">{feedback.userId}</span>
              </p>
              <p className="text-gray-800 text-base">{feedback.message}</p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(feedback.timestamp).toLocaleString()}
              </p>
            </div>
            <div className="flex items-center space-x-2 flex-shrink-0">
              <button
                onClick={() => handleToggleStatus(feedback.id, feedback.status)}
                className={`p-2 rounded-full transition transform hover:scale-110 ${
                  feedback.status === 'read'
                    ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                }`}
                title={feedback.status === 'read' ? 'Mark as Unread' : 'Mark as Read'}
              >
                {feedback.status === 'read' ? (
                  <Circle className="w-5 h-5" />
                ) : (
                  <CheckCircle className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => handleDeleteFeedback(feedback.id)}
                className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition transform hover:scale-110"
                title="Delete Feedback"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )}
</section>

    </div>
  );
}

export default Reports;
