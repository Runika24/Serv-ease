

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserProfile = () => {
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [user] = useState({
    name: 'Runika Koosa',
    email: 'runikakoosa24@gmail.com',
  });

  const [newReview, setNewReview] = useState({
    productId: '',
    productName: '',
    rating: 5,
    title: '',
    comment: '',
  });

  const fetchUserBookings = async () => {
    try {
      const res = await axios.get('https://serv-ease.onrender.com/api/bookings');
      const userBookings = res.data.filter(b => b.userEmail === user.email);
      setBookings(userBookings);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  const fetchUserReviews = async () => {
    try {
      const res = await axios.get(`https://serv-ease.onrender.com/api/reviews`);
      const userReviews = res.data.data.reviews.filter(r => r.userEmail === user.email);
      setReviews(userReviews);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    }
  };

  useEffect(() => {
    fetchUserBookings();
    fetchUserReviews();
  }, []);

  const handleReviewChange = (e) => {
    setNewReview({ ...newReview, [e.target.name]: e.target.value });
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`https://serv-ease.onrender.com/api/reviews`, {
        ...newReview,
        userName: user.name,
        userEmail: user.email,
      });
      alert('Review submitted!');
      setNewReview({
        productId: '',
        productName: '',
        rating: 5,
        title: '',
        comment: '',
      });
      fetchUserReviews();
    } catch (err) {
      console.error('Error posting review:', err);
      alert('Error submitting review');
    }
  };

  return (
    <div className="container my-5">
      <h3>User Profile</h3>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>

      <h4 className="mt-4">My Bookings</h4>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>Service</th>
              <th>Date</th>
              <th>Time</th>
              <th>Booked At</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td>{b.serviceTitle}</td>
                <td>{b.date}</td>
                <td>{b.time}</td>
                <td>{new Date(b.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h4 className="mt-5">Write a Review</h4>
      <form onSubmit={handleAddReview} className="mb-4">
        <div className="mb-2">
          <label>Service ID</label>
          <input
            name="productId"
            className="form-control"
            value={newReview.productId}
            onChange={handleReviewChange}
            required
          />
        </div>
        <div className="mb-2">
          <label>Service Name</label>
          <input
            name="productName"
            className="form-control"
            value={newReview.productName}
            onChange={handleReviewChange}
            required
          />
        </div>
        <div className="mb-2">
          <label>Rating (1-5)</label>
          <input
            name="rating"
            type="number"
            className="form-control"
            min="1"
            max="5"
            value={newReview.rating}
            onChange={handleReviewChange}
            required
          />
        </div>
        <div className="mb-2">
          <label>Title</label>
          <input
            name="title"
            className="form-control"
            value={newReview.title}
            onChange={handleReviewChange}
            required
          />
        </div>
        <div className="mb-2">
          <label>Comment</label>
          <textarea
            name="comment"
            className="form-control"
            value={newReview.comment}
            onChange={handleReviewChange}
            required
          />
        </div>
        <button className="btn btn-primary">Submit Review</button>
      </form>

      <h4>My Reviews</h4>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <ul>
          {reviews.map(r => (
            <li key={r._id}>
              <strong>{r.productName}</strong> - {r.rating}⭐ - {r.title}<br />
              {r.comment}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserProfile;
