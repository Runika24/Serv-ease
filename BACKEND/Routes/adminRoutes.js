const express = require('express');
const router = express.Router();
const { getAdminAnalytics } = require('../Controllers/adminController');

router.get('/analytics', getAdminAnalytics);

module.exports = router;

