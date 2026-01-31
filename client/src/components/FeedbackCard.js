'use client';

/**
 * Feedback Card Component
 * Displays a single feedback item with edit/delete actions
 */

import React from 'react';

const FeedbackCard = ({ feedback, onEdit, onDelete }) => {
  /**
   * Format date to readable string
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  /**
   * Get category badge class
   */
  const getCategoryClass = (category) => {
    const classes = {
      bug: 'category-bug',
      feature: 'category-feature',
      improvement: 'category-improvement',
      other: 'category-other',
    };
    return classes[category] || 'category-other';
  };

  /**
   * Render rating stars
   */
  const renderRating = (rating) => {
    return (
      <div className="rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={`star ${star <= rating ? 'filled' : ''}`}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="feedback-card">
      <div className="feedback-header">
        <h3 className="feedback-title">{feedback.title}</h3>
        <span className={`feedback-category ${getCategoryClass(feedback.category)}`}>{feedback.category}</span>
      </div>

      <p className="feedback-description">{feedback.description}</p>

      <div className="feedback-meta">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {renderRating(feedback.rating)}
          <span>{formatDate(feedback.createdAt)}</span>
        </div>

        <div className="feedback-actions">
          <button className="btn btn-secondary btn-sm" onClick={() => onEdit(feedback)}>
            Edit
          </button>
          <button className="btn btn-danger btn-sm" onClick={() => onDelete(feedback._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;
