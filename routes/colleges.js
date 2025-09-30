const express = require('express');
const router = express.Router();
const College = require('../models/College');

// GET /api/colleges?location=&course=&feeMin=&feeMax=&search=&sort=
router.get('/', async (req, res) => {
  try {
    const { location, course, feeMin, feeMax, search, sort } = req.query;
    let filter = {};
    
    if(location) filter.location = location;
    if(course) filter.course = course;
    if(feeMin || feeMax) filter.fee = {};
    if(feeMin) filter.fee.$gte = Number(feeMin);
    if(feeMax) filter.fee.$lte = Number(feeMax);
    if(search) filter.name = { $regex: search, $options: 'i' };

    let query = College.find(filter);
    if(sort === 'low') query = query.sort({ fee: 1 });
    if(sort === 'high') query = query.sort({ fee: -1 });

    const colleges = await query;
    res.json(colleges);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
