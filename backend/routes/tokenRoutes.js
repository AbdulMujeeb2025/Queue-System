const express = require('express');
const router = express.Router();
const { generateToken, getAllTokens } = require('../controllers/tokenController');
const { getNextForPurpose, completeToken, getCurrentServing } = require('../controllers/counterController');

router.post('/generate-token', generateToken);
router.get('/tokens', getAllTokens);

// Counter endpoints
router.post('/counter/next/:purpose', getNextForPurpose);
router.put('/counter/complete/:id', completeToken);
router.get('/counter/current/:purpose', getCurrentServing);

module.exports = router;
