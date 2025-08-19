const express = require('express');
const router = express.Router();
const authenticateUser = require('../middleware/auth');
const {
  getAllReviews,
  getReviewById,
  createReview,
  updateReviewHelpful,
  deleteReview,
  getReviewStats,
  getReviewsByService
} = require('../Controllers/reviewsController');

// Routes
router.get('/', getAllReviews);
router.get('/service/:serviceId', getReviewsByService); // ✅ Use this in frontend
router.get('/:id', getReviewById);
router.post('/', authenticateUser, createReview); // ✅ Secure
router.put('/:id/helpful', updateReviewHelpful);
router.delete('/:id', deleteReview);
router.get('/stats/:serviceId', getReviewStats);

module.exports = router;
