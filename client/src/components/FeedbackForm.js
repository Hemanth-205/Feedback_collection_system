'use client';

/**
 * Feedback Form Component
 * Reusable form for creating and editing feedback
 */

import React, { useState } from 'react';

const FeedbackForm = ({ initialData = null, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    category: initialData?.category || 'other',
    description: initialData?.description || '',
    rating: initialData?.rating || 3,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  /**
   * Handle input changes
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'rating' ? parseInt(value, 10) : value,
    });
    if (error) setError('');
  };

  /**
   * Validate form inputs
   */
  const validateForm = () => {
    const { title, description } = formData;

    if (!title.trim()) {
      setError('Title is required');
      return false;
    }

    if (title.length > 100) {
      setError('Title cannot exceed 100 characters');
      return false;
    }

    if (!description.trim()) {
      setError('Description is required');
      return false;
    }

    if (description.length > 1000) {
      setError('Description cannot exceed 1000 characters');
      return false;
    }

    return true;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    setLoading(true);

    const result = await onSubmit(formData);

    if (!result.success) {
      setError(result.error);
    }

    setLoading(false);
  };

  /**
   * Render star rating input
   */
  const renderRatingInput = () => {
    return (
      <div className="rating" style={{ gap: '0.5rem' }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setFormData({ ...formData, rating: star })}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.5rem',
              color: star <= formData.rating ? '#fbbf24' : '#d1d5db',
              transition: 'color 0.2s',
            }}
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter feedback title"
          maxLength={100}
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select id="category" name="category" value={formData.category} onChange={handleChange} disabled={loading}>
          <option value="bug">Bug Report</option>
          <option value="feature">Feature Request</option>
          <option value="improvement">Improvement</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your feedback in detail"
          maxLength={1000}
          disabled={loading}
        />
        <small style={{ color: '#94a3b8', fontSize: '0.75rem' }}>{formData.description.length}/1000 characters</small>
      </div>

      <div className="form-group">
        <label>Rating</label>
        {renderRatingInput()}
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update Feedback' : 'Submit Feedback'}
        </button>
      </div>
    </form>
  );
};

export default FeedbackForm;
