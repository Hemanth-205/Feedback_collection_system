'use client';

/**
 * Dashboard Page Component
 * Displays user's feedback list with CRUD operations
 */

import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import FeedbackForm from '../components/FeedbackForm';
import FeedbackCard from '../components/FeedbackCard';

const Dashboard = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingFeedback, setEditingFeedback] = useState(null);

  /**
   * Fetch user's feedback from API
   */
  const fetchFeedback = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/feedback');
      setFeedback(response.data.feedback);
      setError('');
    } catch (err) {
      setError('Failed to load feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Load feedback on component mount
  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  /**
   * Handle creating new feedback
   */
  const handleCreate = async (data) => {
    try {
      const response = await api.post('/feedback', data);
      setFeedback([response.data.feedback, ...feedback]);
      setShowForm(false);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.message || 'Failed to create feedback' };
    }
  };

  /**
   * Handle updating existing feedback
   */
  const handleUpdate = async (id, data) => {
    try {
      const response = await api.put(`/feedback/${id}`, data);
      setFeedback(feedback.map((f) => (f._id === id ? response.data.feedback : f)));
      setEditingFeedback(null);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.message || 'Failed to update feedback' };
    }
  };

  /**
   * Handle deleting feedback
   */
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) {
      return;
    }

    try {
      await api.delete(`/feedback/${id}`);
      setFeedback(feedback.filter((f) => f._id !== id));
    } catch (err) {
      alert('Failed to delete feedback. Please try again.');
    }
  };

  /**
   * Open edit form for a feedback item
   */
  const handleEdit = (feedbackItem) => {
    setEditingFeedback(feedbackItem);
    setShowForm(false);
  };

  /**
   * Calculate statistics
   */
  const stats = {
    total: feedback.length,
    bugs: feedback.filter((f) => f.category === 'bug').length,
    features: feedback.filter((f) => f.category === 'feature').length,
    improvements: feedback.filter((f) => f.category === 'improvement').length,
  };

  if (loading) {
    return (
      <div className="container dashboard">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          Loading your feedback...
        </div>
      </div>
    );
  }

  return (
    <div className="container dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <h1 className="page-title">My Feedback</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowForm(true);
            setEditingFeedback(null);
          }}
        >
          + New Feedback
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Feedback</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#dc2626' }}>
            {stats.bugs}
          </div>
          <div className="stat-label">Bug Reports</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#2563eb' }}>
            {stats.features}
          </div>
          <div className="stat-label">Feature Requests</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#16a34a' }}>
            {stats.improvements}
          </div>
          <div className="stat-label">Improvements</div>
        </div>
      </div>

      {/* Error Message */}
      {error && <div className="alert alert-error">{error}</div>}

      {/* Create Feedback Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Submit New Feedback</h2>
              <button className="modal-close" onClick={() => setShowForm(false)}>
                &times;
              </button>
            </div>
            <FeedbackForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
          </div>
        </div>
      )}

      {/* Edit Feedback Modal */}
      {editingFeedback && (
        <div className="modal-overlay" onClick={() => setEditingFeedback(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Edit Feedback</h2>
              <button className="modal-close" onClick={() => setEditingFeedback(null)}>
                &times;
              </button>
            </div>
            <FeedbackForm
              initialData={editingFeedback}
              onSubmit={(data) => handleUpdate(editingFeedback._id, data)}
              onCancel={() => setEditingFeedback(null)}
            />
          </div>
        </div>
      )}

      {/* Feedback List */}
      {feedback.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <h3>No feedback yet</h3>
          <p>Click "New Feedback" to submit your first feedback.</p>
        </div>
      ) : (
        <div>
          {feedback.map((item) => (
            <FeedbackCard key={item._id} feedback={item} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
