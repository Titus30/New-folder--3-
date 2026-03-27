const express = require('express');
const router = express.Router();
const { validateSEO } = require('../modules/seoValidator');
const { aiAuditSEO } = require('../modules/seoAiAudit');

// POST /api/seo/validate
router.post('/validate', (req, res) => {
  try {
    const { content, meta, keywords } = req.body;
    if (!content) return res.status(400).json({ error: 'Provide content string' });
    const report = validateSEO(content, meta || {}, keywords || []);
    res.json({ success: true, report });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/seo/ai-audit — Claude-powered deep SEO analysis
router.post('/ai-audit', async (req, res) => {
  try {
    const { content, meta, keywords } = req.body;
    if (!content) return res.status(400).json({ error: 'Provide content string' });
    const baseReport = validateSEO(content, meta || {}, keywords || []);
    const aiAudit = await aiAuditSEO(content, meta || {}, keywords || [], baseReport);
    res.json({ success: true, baseReport, aiAudit });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
