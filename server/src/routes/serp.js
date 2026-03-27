const express = require('express');
const router = express.Router();
const { analyzeSerpGaps } = require('../modules/serpAnalysis');

// POST /api/serp/gap
router.post('/gap', (req, res) => {
  try {
    const { keywords, clusterData } = req.body;
    if (!keywords || !Array.isArray(keywords) || keywords.length === 0) {
      return res.status(400).json({ error: 'Provide a keywords array' });
    }
    const analysis = analyzeSerpGaps(keywords, clusterData || {});
    res.json({ success: true, ...analysis });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
