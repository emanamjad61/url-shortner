const express = require('express');
const router = express.Router();
const shortid = require('shortid');
const Url = require('../models/Url');

// Shorten URL
router.post('/shorten', async (req, res) => {
  const { longUrl } = req.body;
  const shortUrl = shortid.generate();

  try {
    let url = await Url.findOne({ longUrl });

    if (url) {
      res.json(url);
    } else {
      url = new Url({
        longUrl,
        shortUrl,
      });

      await url.save();
      res.json(url);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json('Server error');
  }
});

// Redirect to long URL
router.get('/:shortUrl', async (req, res) => {
  try {
    const url = await Url.findOne({ shortUrl: req.params.shortUrl });

    if (url) {
      url.clickCount++;
      await url.save();
      return res.redirect(url.longUrl);
    } else {
      return res.status(404).json('No URL found');
    }
  } catch (err) {
    console.error(err);
    res.status(500).json('Server error');
  }
});

module.exports = router;
