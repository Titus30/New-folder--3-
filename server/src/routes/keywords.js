const express = require('express');
const router = express.Router();
const { clusterKeywords, generateRelatedKeywords, generateClusterSummary } = require('../modules/keywordCluster');

// POST /api/keywords/cluster
router.post('/cluster', (req, res) => {
  try {
    const { keywords, seedKeyword } = req.body;
    if (!keywords && !seedKeyword) {
      return res.status(400).json({ error: 'Provide keywords array or seedKeyword' });
    }
    let allKeywords = keywords || [];
    if (seedKeyword && !allKeywords.includes(seedKeyword)) allKeywords.unshift(seedKeyword);
    // Auto-expand if only seed provided
    if (allKeywords.length <= 1) {
      const related = generateRelatedKeywords(seedKeyword || allKeywords[0]);
      allKeywords = [...allKeywords, ...related];
    }
    const clusters = clusterKeywords(allKeywords);
    const summary = generateClusterSummary(clusters);
    res.json({ success: true, keywords: allKeywords, clusters, summary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/keywords/expand?seed=blogy
router.get('/expand', (req, res) => {
  const { seed } = req.query;
  if (!seed) return res.status(400).json({ error: 'Provide seed query param' });
  const related = generateRelatedKeywords(seed);
  res.json({ seed, related });
});

module.exports = router;
