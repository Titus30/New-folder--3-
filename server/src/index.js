require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const keywordsRouter = require('./routes/keywords');
const serpRouter = require('./routes/serp');
const blogRouter = require('./routes/blog');
const seoRouter = require('./routes/seo');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/keywords', keywordsRouter);
app.use('/api/serp', serpRouter);
app.use('/api/blog', blogRouter);
app.use('/api/seo', seoRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    version: '1.0.0',
    engine: 'Blogy AI Blog Engine',
    timestamp: new Date().toISOString()
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Blogy AI Engine running on http://localhost:${PORT}`);
  console.log(`💡 Health: http://localhost:${PORT}/api/health\n`);
});
