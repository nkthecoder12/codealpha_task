const express = require('express');
const router = express.Router();
const Url = require('../models/Url');

// @route   GET /:shortCode
// @desc    Redirect to the original long URL
router.get('/:shortCode', async (req, res) => {
  try {
    // Find the URL document by its short code
    const url = await Url.findOne({ shortCode: req.params.shortCode });

    if (url) {
      // If found, redirect to the long URL
      return res.redirect(url.longUrl);
    } else {
      // If not found, send a 404 Not Found response
      return res.status(404).json('No URL found');
    }
  } catch (err) {
    console.error(err);
    res.status(500).json('Server error');
  }
});

module.exports = router;
