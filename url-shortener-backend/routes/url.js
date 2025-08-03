const express = require('express');
const router = express.Router();
const shortid = require('shortid');
const Url = require('../models/Url');
require('dotenv').config();

// A simple regex for URL validation
const isUrlValid = (url) => {
  const urlRegex = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;
  return urlRegex.test(url);
};

// @route   POST /api/shorten
// @desc    Create a short URL
router.post('/', async (req, res) => {
  const { longUrl } = req.body;
  const baseUrl = process.env.BASE_URL;

  // Check if a base URL is provided
  if (!baseUrl) {
    return res.status(500).json('Internal error: Base URL not configured');
  }

  // Check if the long URL is valid
  if (!isUrlValid(longUrl)) {
    return res.status(400).json('Invalid URL provided');
  }

  try {
    // Check if the long URL already exists in the database
    let url = await Url.findOne({ longUrl });

    if (url) {
      // If it exists, return the existing short URL
      return res.status(200).json(url);
    } else {
      // If it doesn't exist, generate a new short code
      const shortCode = shortid.generate();
      const shortUrl = `${baseUrl}/${shortCode}`;

      // Create a new URL document
      url = new Url({
        longUrl,
        shortCode,
        shortUrl,
      });

      // Save it to the database
      await url.save();

      // Return the new URL document
      return res.status(201).json(url);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json('Server error');
  }
});

module.exports = router;
