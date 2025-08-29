import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ServiceReview = ({ serviceId }) => {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`https://serv-ease.onrender.com/api/reviews/${serviceId}`);
      setReviews(res.data.reviews);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [serviceId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        'https://serv-ease.onrender.com/api/reviews',
        {
          serviceId,
          rating,
          comment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setRating(0);
      setComment('');
      fetchReviews(); // refresh after submit
    } catch (err) {
      console.error('Error submitting review:', err);
    }
  };

  if (loading) return <p>Loading reviews...</p>;

  return (
    <div className="p-4 border rounded-lg shadow-md mt-4">
      <h3 className="text-xl font-semibold mb-2">Reviews</h3>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-2">
          <label className="block mb-1">Rating (1 to 5):</label>
          <input
            type="number"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="border rounded px-2 py-1 w-20"
            required
          />
        </div>
        <div className="mb-2">
          <label className="block mb-1">Comment:</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="border rounded px-2 py-1 w-full"
            required
          ></textarea>
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Submit Review
        </button>
      </form>

      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <ul className="space-y-3">
          {reviews.map((review) => (
            <li key={review._id} className="bg-gray-100 p-3 rounded">
              <strong>Rating:</strong> {review.rating}/5 <br />
              <strong>Comment:</strong> {review.comment} <br />
              <span className="text-sm text-gray-600">by {review.userName}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ServiceReview;
