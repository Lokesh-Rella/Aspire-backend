const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

// GET all reviews
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find();
    res.json(reviews);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
});

// POST add review
router.post('/', async (req, res) => {
  try {
    const { college, reviewer, rating, comment } = req.body;
    const newReview = new Review({ college, reviewer, rating, comment });
    await newReview.save();
    res.status(201).json(newReview);
  } catch(err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
