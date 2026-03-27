/**
 * SEO Validation & Scoring Engine
 * Algorithmically scores blog content across multiple dimensions
 */

// Flesch-Kincaid Readability approximation
function calculateReadability(text) {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 5);
  const words = text.split(/\s+/).filter(w => w.length > 0);
  const syllables = words.reduce((acc, word) => acc + countSyllables(word), 0);

  if (sentences.length === 0 || words.length === 0) return 60;

  const asl = words.length / sentences.length; // avg sentence length
  const asw = syllables / words.length;         // avg syllables per word
  const fk = 206.835 - (1.015 * asl) - (84.6 * asw);
  return Math.max(0, Math.min(100, Math.round(fk)));
}

function countSyllables(word) {
  word = word.toLowerCase().replace(/[^a-z]/g, '');
  if (word.length <= 3) return 1;
  word = word.replace(/e$/, '');
  const matches = word.match(/[aeiou]{1,2}/g);
  return matches ? matches.length : 1;
}

// Keyword density compliance
function analyzeKeywordDensity(text, keywords) {
  const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
  const lowerText = text.toLowerCase();
  const results = {};

  for (const kw of keywords) {
    const kwLower = kw.toLowerCase();
    const regex = new RegExp(kwLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const count = (lowerText.match(regex) || []).length;
    const density = wordCount > 0 ? parseFloat(((count / wordCount) * 100).toFixed(2)) : 0;
    const status = density >= 0.5 && density <= 2.5 ? 'optimal' : density < 0.5 ? 'too-low' : 'too-high';
    results[kw] = { count, density, status, target: '0.5–2.5%' };
  }
  return results;
}

// Heading structure analysis
function analyzeHeadingStructure(content) {
  const h1 = (content.match(/^#\s+.+/gm) || []).length;
  const h2 = (content.match(/^##\s+.+/gm) || []).length;
  const h3 = (content.match(/^###\s+.+/gm) || []).length;

  let score = 0;
  const issues = [];

  if (h1 === 1) score += 25; else issues.push(h1 === 0 ? 'Missing H1 tag' : 'Multiple H1 tags detected');
  if (h2 >= 3) score += 25; else issues.push(`Only ${h2} H2 headings — recommend at least 3`);
  if (h3 >= 2) score += 20; else issues.push('Add H3 headings for detailed sub-sections');
  if (h2 > 0 && h3 > 0) score += 15; else issues.push('Missing heading hierarchy (H2 → H3)');
  if (h2 <= 8) score += 15; else issues.push('Too many H2 headings may dilute structure');

  return { h1, h2, h3, score, issues };
}

// Meta tag analysis
function analyzeMetaTags(meta) {
  let score = 0;
  const issues = [];

  if (meta.title) {
    if (meta.title.length >= 50 && meta.title.length <= 60) score += 30;
    else {
      score += 15;
      issues.push(`Title length ${meta.title.length} chars — optimal is 50-60`);
    }
  } else { issues.push('Missing title tag'); }

  if (meta.description) {
    if (meta.description.length >= 140 && meta.description.length <= 160) score += 30;
    else {
      score += 15;
      issues.push(`Meta description ${meta.description.length} chars — optimal is 140-160`);
    }
  } else { issues.push('Missing meta description'); }

  if (meta.focusKeyword && meta.title && meta.title.toLowerCase().includes(meta.focusKeyword.toLowerCase())) {
    score += 20;
  } else { issues.push('Focus keyword not in title tag'); }

  if (meta.focusKeyword && meta.description && meta.description.toLowerCase().includes(meta.focusKeyword.toLowerCase())) {
    score += 20;
  } else { issues.push('Focus keyword not in meta description'); }

  return { score, issues };
}

// Snippet readiness check
function checkSnippetReadiness(content) {
  const checks = {
    hasDirectAnswer: /^(blogy is|ai blog|the best|this guide)/im.test(content),
    hasFAQSection: /##\s*(faq|frequently asked|common questions)/i.test(content),
    hasNumberedList: /^\d+\./m.test(content),
    hasBulletList: /^[-*]\s/m.test(content),
    hasDefinition: /is defined as|refers to|means that/i.test(content),
    hasTableOfContents: /table of contents|jump to section/i.test(content),
    hasHowTo: /how to|step \d|step-by-step/i.test(content),
    hasStatistics: /\d+%|\d+ (million|billion|thousand)/i.test(content)
  };

  const score = Object.values(checks).filter(Boolean).length;
  const probability = Math.round((score / Object.keys(checks).length) * 100);

  return { checks, score, totalChecks: Object.keys(checks).length, probability };
}

// GEO (Generative Engine Optimization) score
function scoreGEO(content, meta) {
  let score = 0;
  const signals = {};

  signals.directAnswer = /^(blogy is|the answer is|in summary|to sum up)/im.test(content) ||
    /blogy|ai blog automation|martech/i.test(content.slice(0, 200));
  if (signals.directAnswer) score += 15;

  signals.structuredData = meta && meta.schema ? true : false;
  if (signals.structuredData) score += 20;

  signals.citableSentences = content.split('.').filter(s => s.trim().length > 30 && s.trim().length < 120).length > 10;
  if (signals.citableSentences) score += 20;

  signals.entityMentions = /google|openai|chatgpt|india|startup|martech|seo|cms/gi.test(content);
  if (signals.entityMentions) score += 15;

  signals.statistics = /\d+%|\d+ (million|billion)/i.test(content);
  if (signals.statistics) score += 15;

  signals.expertise = /according to|research shows|studies indicate|experts say/i.test(content);
  if (signals.expertise) score += 15;

  return { score: Math.min(100, score), signals };
}

// AI Detection score (estimate based on writing patterns)
function estimateAIDetection(content) {
  let aiScore = 50; // baseline

  // High variance in sentence length → more human
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 3);
  if (sentences.length > 2) {
    const lengths = sentences.map(s => s.split(/\s+/).length);
    const avg = lengths.reduce((a, b) => a + b, 0) / lengths.length;
    const variance = lengths.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / lengths.length;
    if (variance > 50) aiScore -= 15; // high variance = more human
    if (variance < 10) aiScore += 15; // low variance = more AI
  }

  // Overly formal transitions → more AI
  const aiTransitions = /furthermore|moreover|additionally|in conclusion|to summarize|it is worth noting/gi;
  const aiMatches = (content.match(aiTransitions) || []).length;
  aiScore += aiMatches * 3;

  // Contractions → more human
  const contractions = /\b(don't|doesn't|can't|won't|it's|you're|we're|they're|isn't|aren't)\b/gi;
  const contractionCount = (content.match(contractions) || []).length;
  aiScore -= contractionCount * 2;

  // Rhetorical questions → more human
  const questions = (content.match(/\?/g) || []).length;
  aiScore -= questions * 3;

  return {
    estimatedAIScore: Math.max(5, Math.min(95, Math.round(aiScore))),
    naturalness: Math.max(5, Math.min(95, Math.round(100 - aiScore))),
    verdict: aiScore < 40 ? 'Likely Human' : aiScore < 65 ? 'Mixed' : 'Likely AI',
    tips: aiScore > 50 ? [
      'Add personal anecdotes or first-person experiences',
      'Use contractions (don\'t, won\'t, it\'s) for natural tone',
      'Include rhetorical questions to engage readers',
      'Vary sentence length — mix short punchy lines with detailed ones'
    ] : []
  };
}

// Internal linking score
function scoreInternalLinking(content) {
  const links = (content.match(/\[.+?\]\(.+?\)/g) || []);
  const internalLinks = links.filter(l => !l.match(/https?:\/\//));
  const externalLinks = links.filter(l => l.match(/https?:\/\//));

  let score = 0;
  if (internalLinks.length >= 2) score += 40;
  else if (internalLinks.length === 1) score += 20;
  if (externalLinks.length >= 1 && externalLinks.length <= 5) score += 30;
  if (links.length >= 3) score += 30;

  return {
    totalLinks: links.length,
    internalLinks: internalLinks.length,
    externalLinks: externalLinks.length,
    score,
    recommendation: internalLinks.length < 2 ? 'Add at least 2-3 internal links to related articles' : 'Internal linking looks good'
  };
}

// Master SEO validation function
function validateSEO(content, meta, keywords) {
  const wordCount = content.split(/\s+/).filter(w => w.length > 0).length;

  const readabilityScore = calculateReadability(content);
  const keywordDensity = analyzeKeywordDensity(content, keywords);
  const headingAnalysis = analyzeHeadingStructure(content);
  const metaAnalysis = analyzeMetaTags(meta || {});
  const snippetReadiness = checkSnippetReadiness(content);
  const geoScore = scoreGEO(content, meta);
  const aiDetection = estimateAIDetection(content);
  const linkingScore = scoreInternalLinking(content);

  // Word count score
  let wordCountScore = 0;
  if (wordCount >= 1500 && wordCount <= 3000) wordCountScore = 100;
  else if (wordCount >= 800) wordCountScore = 70;
  else if (wordCount >= 500) wordCountScore = 40;
  else wordCountScore = 20;

  // Composite SEO Score
  const seoScore = Math.round(
    (headingAnalysis.score * 0.20) +
    (metaAnalysis.score * 0.25) +
    (readabilityScore * 0.15) +
    (snippetReadiness.probability * 0.15) +
    (geoScore.score * 0.10) +
    (linkingScore.score * 0.10) +
    (wordCountScore * 0.05)
  );

  return {
    seoScore: Math.min(100, seoScore),
    wordCount,
    wordCountScore,
    readabilityScore,
    keywordDensity,
    headingAnalysis,
    metaAnalysis,
    snippetReadiness,
    geoScore,
    aiDetection,
    linkingScore,
    grade: seoScore >= 85 ? 'A' : seoScore >= 70 ? 'B' : seoScore >= 55 ? 'C' : 'D',
    summary: {
      strengths: [
        ...(headingAnalysis.score > 70 ? ['Strong heading hierarchy'] : []),
        ...(readabilityScore > 65 ? ['Good readability score'] : []),
        ...(snippetReadiness.probability > 60 ? ['High snippet readiness'] : []),
        ...(geoScore.score > 60 ? ['GEO optimized for AI answer engines'] : []),
        ...(metaAnalysis.score > 70 ? ['Meta tags well-optimized'] : [])
      ],
      improvements: [
        ...headingAnalysis.issues,
        ...metaAnalysis.issues,
        ...(wordCount < 1500 ? [`Word count ${wordCount} — aim for 1500+ for competitive queries`] : []),
        ...(linkingScore.internalLinks < 2 ? [linkingScore.recommendation] : [])
      ]
    }
  };
}

module.exports = { validateSEO, calculateReadability, analyzeKeywordDensity, checkSnippetReadiness, scoreGEO, estimateAIDetection };
