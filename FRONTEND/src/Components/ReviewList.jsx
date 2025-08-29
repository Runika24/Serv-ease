import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ReviewList = ({ serviceId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get(`https://serv-ease.onrender.com/api/reviews?serviceId=${serviceId}`);
        setReviews(res.data);
      } catch (error) {
        console.error('Error fetching reviews:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [serviceId]);

  if (loading) return <p>Loading reviews...</p>;
  if (reviews.length === 0) return <p>No reviews yet.</p>;

  return (
    <div className="mt-4">
      <h4 className="mb-3">Customer Reviews</h4>
      {reviews.map((review) => (
        <div key={review._id} className="border rounded p-3 mb-3">
          <strong>Rating: {review.rating}⭐</strong>
          <p>{review.comment}</p>
          <small className="text-muted">By: {review.user}</small>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
