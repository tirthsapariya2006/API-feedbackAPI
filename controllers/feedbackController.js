const feeedbackModel = require('../models/feedbackModel');

exports.submitFeedback = async (req, res) => {
  try {
    const { productname, rating, discription } = req.body;
    const newFeedback = new feeedbackModel({ productname, rating, discription });
    await newFeedback.save();
    res.status(201).json({ message: 'Feedback submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
};

exports.getallFeedback = async (req, res) => {
  try {
    const feedbacks = await feeedbackModel.find();  
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve feedbacks' });
  }
};

exports.deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    await feeedbackModel.findByIdAndDelete(id);
    res.status(200).json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
};