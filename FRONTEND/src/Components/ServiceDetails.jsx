import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ReviewForm from '../Components/ReviewForm';
import ReviewList from '../Components/ReviewList';
import ReviewStats from '../Components/ReviewStats';
const ServiceDetails = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [canReview, setCanReview] = useState(false);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/services/${id}`);
        setService(res.data);
      } catch (err) {
        console.error('❌ Error fetching service:', err.message);
      }
    };

    const fetchReviews = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/reviews/service/${id}`);
        setReviews(res.data);
      } catch (err) {
        console.error('❌ Error fetching reviews:', err.message);
      }
    };

    const checkBooking = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const decoded = JSON.parse(atob(token.split('.')[1]));
        const userEmail = decoded?.email;

        if (!userEmail) return;

        const res = await axios.get(`http://localhost:5000/api/bookings/all`);
        const userBookings = res.data.filter(
          b => b.user?.email === userEmail && b.service?._id === id
        );
        if (userBookings.length > 0) setCanReview(true);
      } catch (err) {
        console.error('❌ Error checking booking:', err.message);
      }
    };

    fetchService();
    fetchReviews();
    checkBooking();
  }, [id]);

  return (
    <div className="container mt-4">
      {service ? (
        <>
          <h2>{service.title}</h2>
          <p>{service.description}</p>
          <p><strong>Category:</strong> {service.category}</p>
          <p><strong>Price:</strong> ₹{service.price}</p>

          <h4 className="mt-5">Reviews</h4>
          {reviews.length > 0 ? (
            reviews.map((r) => (
              <div key={r._id} className="mb-3 p-3 border rounded shadow-sm bg-light">
    <p className="fw-bold text-primary mb-1">{r.user?.name || 'User'}</p>
    <p className="mb-1">⭐ Rating: {r.rating}</p>
    <p className="text-muted">{r.comment}</p>
  </div>
            ))
           

          ) : (
            <p>No reviews yet.</p>
          )}

          {/* Review Form (only if user booked) */}
          <ReviewForm serviceId={id} canReview={canReview} />
          {service && <ReviewStats serviceId={service._id} />}
          {/* Optional: Display review list separately (for sorting, stats etc.) */}
          {/* <ReviewList serviceId={service._id} /> */}
        </>
      ) : (
        <p>Loading service details...</p>
      )}
    </div>
  );
};

export default ServiceDetails;
