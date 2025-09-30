const express = require('express');
const router = express.Router();
const Favorite = require('../models/Favorite');
const College = require('../models/College');

// GET favorites (return college details directly)
router.get('/', async (req, res) => {
  try {
    const favorites = await Favorite.find().populate('collegeId');
    // Map to just the college object
    const favColleges = favorites.map(fav => fav.collegeId);
    res.json(favColleges);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST add favorite
router.post('/', async (req, res) => {
  try {
    const { collegeId } = req.body;
    // Check if already exists
    const exists = await Favorite.findOne({ collegeId });
    if (exists) return res.status(400).json({ message: 'Already in favorites' });

    const newFav = new Favorite({ collegeId });
    await newFav.save();

    // Return full college details
    const college = await College.findById(collegeId);
    res.status(201).json(college);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE favorite by collegeId
router.delete('/:collegeId', async (req, res) => {
  try {
    const { collegeId } = req.params;
    const deleted = await Favorite.findOneAndDelete({ collegeId });
    if (!deleted) return res.status(404).json({ message: 'Favorite not found' });
    res.json({ message: 'Removed from favorites' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
