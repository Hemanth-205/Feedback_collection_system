/**
 * Feedback Routes
 * Handles CRUD operations for feedback
 */

const express = require('express');
const Feedback = require('../models/Feedback');
const { auth, isAdmin } = require('../middleware/auth');

const router = express.Router();

/**
 * @route   POST /api/feedback
 * @desc    Create new feedback
 * @access  Private
 */
router.post('/', auth, async (req, res) => {
  try {
    const { title, category, description, rating } = req.body;

    // Validate required fields
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    // Create new feedback
    const feedback = new Feedback({
      user: req.user._id,
      title,
      category: category || 'other',
      description,
      rating: rating || 3,
    });

    await feedback.save();

    // Populate user info before sending response
    await feedback.populate('user', 'name email');

    res.status(201).json({
      message: 'Feedback created successfully',
      feedback,
    });
  } catch (error) {
    console.error('Create feedback error:', error);
    res.status(500).json({ message: 'Server error while creating feedback' });
  }
});

/**
 * @route   GET /api/feedback
 * @desc    Get all feedback for the logged-in user
 * @access  Private
 */
router.get('/', auth, async (req, res) => {
  try {
    // Get feedback only for the logged-in user
    const feedback = await Feedback.find({ user: req.user._id })
      .populate('user', 'name email')
      .sort({ createdAt: -1 }); // Most recent first

    res.json({ feedback });
  } catch (error) {
    console.error('Get feedback error:', error);
    res.status(500).json({ message: 'Server error while fetching feedback' });
  }
});

/**
 * @route   GET /api/feedback/all
 * @desc    Get all feedback (Admin only)
 * @access  Private/Admin
 */
router.get('/all', auth, isAdmin, async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json({ feedback });
  } catch (error) {
    console.error('Get all feedback error:', error);
    res.status(500).json({ message: 'Server error while fetching feedback' });
  }
});

/**
 * @route   GET /api/feedback/:id
 * @desc    Get single feedback by ID
 * @access  Private
 */
router.get('/:id', auth, async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id).populate('user', 'name email');

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    // Check if user owns this feedback or is admin
    if (feedback.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this feedback' });
    }

    res.json({ feedback });
  } catch (error) {
    console.error('Get single feedback error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Feedback not found' });
    }
    res.status(500).json({ message: 'Server error while fetching feedback' });
  }
});

/**
 * @route   PUT /api/feedback/:id
 * @desc    Update feedback
 * @access  Private
 */
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, category, description, rating } = req.body;

    // Find feedback
    let feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    // Check if user owns this feedback
    if (feedback.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this feedback' });
    }

    // Update fields
    feedback.title = title || feedback.title;
    feedback.category = category || feedback.category;
    feedback.description = description || feedback.description;
    feedback.rating = rating || feedback.rating;

    await feedback.save();

    // Populate user info before sending response
    await feedback.populate('user', 'name email');

    res.json({
      message: 'Feedback updated successfully',
      feedback,
    });
  } catch (error) {
    console.error('Update feedback error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Feedback not found' });
    }
    res.status(500).json({ message: 'Server error while updating feedback' });
  }
});

/**
 * @route   DELETE /api/feedback/:id
 * @desc    Delete feedback
 * @access  Private
 */
router.delete('/:id', auth, async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    // Check if user owns this feedback or is admin
    if (feedback.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this feedback' });
    }

    await Feedback.findByIdAndDelete(req.params.id);

    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    console.error('Delete feedback error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Feedback not found' });
    }
    res.status(500).json({ message: 'Server error while deleting feedback' });
  }
});

module.exports = router;
