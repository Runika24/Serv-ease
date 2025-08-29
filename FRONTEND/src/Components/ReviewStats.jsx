import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ReviewStats = ({ serviceId }) => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`https://serv-ease.onrender.com/api/reviews/stats/${serviceId}`);
        setStats(res.data.data);
      } catch (error) {
        console.error("Error fetching review stats:", error.message);
      }
    };

    if (serviceId) fetchStats();
  }, [serviceId]);

  if (!stats) return null;

  return (
    <div className="mt-4">
      <h5>Overall Rating: ⭐ {stats.averageRating} / 5</h5>
      <p>Total Reviews: {stats.totalReviews}</p>
      <div>
        {[5, 4, 3, 2, 1].map((star) => (
          <div key={star}>
            <strong>{star}★:</strong> {stats.ratingDistribution[star] || 0}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewStats;
