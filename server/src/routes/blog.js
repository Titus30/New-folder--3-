const express = require('express');
const router = express.Router();
const { generateBlog } = require('../modules/blogGenerator');
const { blog1, blog2 } = require('../data/blogs');
const { validateSEO } = require('../modules/seoValidator');
const productAnalysis = require('../data/productAnalysis');

// GET /api/blog/list
router.get('/list', (req, res) => {
  res.json({
    success: true,
    blogs: [
      { id: blog1.id, title: blog1.title, slug: blog1.slug, wordCount: blog1.wordCount, publishDate: blog1.publishDate, platforms: blog1.platforms, keywords: blog1.keywords.slice(0, 3) },
      { id: blog2.id, title: blog2.title, slug: blog2.slug, wordCount: blog2.wordCount, publishDate: blog2.publishDate, platforms: blog2.platforms, keywords: blog2.keywords.slice(0, 3) }
    ]
  });
});

// GET /api/blog/:id
router.get('/:id', (req, res) => {
  const { id } = req.params;
  let blog = null;
  if (id === 'blog1') blog = blog1;
  else if (id === 'blog2') blog = blog2;
  if (!blog) return res.status(404).json({ error: 'Blog not found' });
  const seoReport = validateSEO(blog.content, blog.meta, blog.keywords);
  res.json({ success: true, blog: { ...blog, seoReport } });
});

// POST /api/blog/generate
router.post('/generate', async (req, res) => {
  try {
    const { keywords, blogId, angle, customTitle } = req.body;
    if (!keywords && !blogId) {
      return res.status(400).json({ error: 'Provide keywords array or blogId' });
    }
    const result = await generateBlog({ keywords, blogId, angle, customTitle });
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/blog/analysis/product
router.get('/analysis/product', (req, res) => {
  res.json({ success: true, analysis: productAnalysis });
});

module.exports = router;
