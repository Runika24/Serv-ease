import React, { useState } from 'react';
import axios from 'axios';

const ReviewForm = ({ serviceId, canReview }) => {
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return setMessage('❌ Please log in to submit a review.');

    try {
      setLoading(true);
      const res = await axios.post(
        'https://serv-ease.onrender.com/api/reviews',
        { serviceId, rating, comment },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage('✅ Review submitted!');
      setRating('');
      setComment('');
    } catch (err) {
      console.error('Review Error:', err.response?.data || err.message);
      setMessage(`❌ ${err.response?.data?.error || 'Failed to submit review.'}`);
    } finally {
      setLoading(false);
    }
  };

  if (!canReview) {
    return (
      <div className="alert alert-warning mt-4" role="alert">
        ⚠️ You can only submit a review after booking this service.
      </div>
    );
  }

  return (
    <div className="card mt-5 shadow-sm">
      <div className="card-body">
        <h4 className="card-title mb-4">Leave a Review</h4>

        {message && (
          <div
            className={`alert ${message.startsWith('✅') ? 'alert-success' : 'alert-danger'}`}
            role="alert"
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Rating (1 to 5)</label>
            <input
              type="number"
              className="form-control"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
              placeholder="Give a rating out of 5"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Comment</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Share your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReviewForm;
