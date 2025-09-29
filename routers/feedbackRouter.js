const feedbackController = require('../controllers/feedbackController');
const express = require('express');
const router = express.Router();

router.post('/', feedbackController.submitFeedback);
router.get('/getall', feedbackController.getallFeedback);
router.delete('/delete', feedbackController.deleteFeedback);

module.exports = router;