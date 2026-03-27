/**
 * Blogy Pitch Deck Generator
 * Bizmark'26 — Prompt & Profit
 * Generates: TeamName_P&P.pptx
 *
 * Structure (5 core slides + cover + closing):
 *   Cover
 *   Slide 1 — AI Blog Engine Architecture (Part 1)
 *   Slide 2 — Blogy Product Audit (Part 2)
 *   Slide 3 — Blog Creation & SEO Validation (Part 3)
 *   Slide 4 — Live Demo & Technical Walkthrough
 *   Slide 5 — Scalability, Differentiation & Business Case
 *   Closing
 */

const PptxGenJS = require('pptxgenjs');

const pptx = new PptxGenJS();

// ── Theme ─────────────────────────────────────────────────────────────────────
const C = {
  bg:        '0F1117',
  card:      '1A1D27',
  primary:   '6366F1',
  primaryL:  '818CF8',
  accent:    '34D399',
  warning:   'FBBF24',
  danger:    'EF4444',
  white:     'FFFFFF',
  muted:     '6B7280',
  text:      'E2E8F0',
};

pptx.layout = 'LAYOUT_WIDE';   // 13.33 x 7.5 in
pptx.author = 'Bizmark\'26 Team';
pptx.title  = 'Blogy — Prompt & Profit';

// ── Helper functions ──────────────────────────────────────────────────────────
function addBg(slide, color) {
  slide.background = { color: color || C.bg };
}

function heading(slide, text, y, opts = {}) {
  slide.addText(text, {
    x: opts.x ?? 0.4, y, w: opts.w ?? 12.5, h: 0.5,
    fontSize: opts.size ?? 24, bold: true,
    color: opts.color ?? C.white, fontFace: 'Calibri',
    ...opts,
  });
}

function sub(slide, text, y, opts = {}) {
  slide.addText(text, {
    x: opts.x ?? 0.4, y, w: opts.w ?? 12.5, h: opts.h ?? 0.35,
    fontSize: opts.size ?? 13, color: opts.color ?? C.muted, fontFace: 'Calibri',
    ...opts,
  });
}

function badge(slide, text, x, y, color) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w: text.length * 0.095 + 0.25, h: 0.28,
    fill: { color: color || C.primary, transparency: 75 },
    line: { color: color || C.primary, width: 1 }
  });
  slide.addText(text, {
    x, y, w: text.length * 0.095 + 0.25, h: 0.28,
    fontSize: 9, bold: true, color: color || C.primaryL,
    align: 'center', valign: 'middle', fontFace: 'Calibri'
  });
}

function card(slide, x, y, w, h, color) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: color || C.card },
    line: { color: C.primary, width: 1, transparency: 70 }
  });
}

function bullet(slide, items, x, y, opts = {}) {
  const lines = items.map(i => ({ text: i, options: { bullet: { type: 'bullet', indent: 15 }, fontSize: opts.size ?? 11, color: opts.color ?? C.text } }));
  slide.addText(lines, { x, y, w: opts.w ?? 5.5, h: opts.h ?? 2.2, fontFace: 'Calibri' });
}

function accentLine(slide, y) {
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.4, y, w: 1.2, h: 0.04,
    fill: { color: C.primary }
  });
}

// ── COVER ────────────────────────────────────────────────────────────────────
const cover = pptx.addSlide();
addBg(cover);

// Big gradient-like title block
cover.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 0.08, fill: { color: C.primary } });
cover.addShape(pptx.ShapeType.rect, { x: 0, y: 7.42, w: 13.33, h: 0.08, fill: { color: C.primary } });

cover.addText('✨ Blogy', {
  x: 0.6, y: 1.2, w: 12, h: 1.2,
  fontSize: 60, bold: true, color: C.white, fontFace: 'Calibri'
});
cover.addText('AI Blog Engine · Prompt & Profit', {
  x: 0.6, y: 2.35, w: 10, h: 0.5,
  fontSize: 22, color: C.primaryL, fontFace: 'Calibri'
});
cover.addText('Bizmark\'26 Hackathon Submission', {
  x: 0.6, y: 2.9, w: 8, h: 0.35,
  fontSize: 14, color: C.muted, fontFace: 'Calibri'
});
cover.addShape(pptx.ShapeType.rect, { x: 0.6, y: 3.35, w: 12.1, h: 0.015, fill: { color: C.primary, transparency: 60 } });
cover.addText('Keyword Intent  →  Structured Prompt Flow  →  GEO-Optimized Blog  →  Live on 5 Platforms', {
  x: 0.6, y: 3.55, w: 12, h: 0.35,
  fontSize: 12, color: C.muted, fontFace: 'Calibri'
});
cover.addText('March 2026', { x: 0.6, y: 6.9, w: 3, h: 0.3, fontSize: 11, color: C.muted, fontFace: 'Calibri' });

// ── SLIDE 1 — Part 1: AI Blog Engine Architecture ────────────────────────────
const s1 = pptx.addSlide();
addBg(s1);

badge(s1, 'PART 1', 0.4, 0.2, C.primary);
heading(s1, 'AI Blog Engine Architecture', 0.55, { size: 28 });
accentLine(s1, 1.15);
sub(s1, 'A repeatable, scalable, 6-stage prompt pipeline from keyword intent to GEO-optimized published blog.', 1.25, { size: 12 });

// Pipeline stages
const stages = [
  { n: '1', name: 'Intent Decoder', desc: 'Maps keyword to blog type\n(listicle, how-to, comparison,\nbrand-authority, thought-leadership)', color: C.primary },
  { n: '2', name: 'Outline Generator', desc: 'H2/H3 structure with\nword-count targets per section\n& snippet-ready formatting', color: C.primaryL },
  { n: '3', name: 'Section Writer', desc: 'Claude-generated content\nwith keyword density\ncontrol (0.5–2.5%)', color: C.accent },
  { n: '4', name: 'SEO Enhancer', desc: 'Schema markup, meta tags,\ninternal links, keyword\nplacement validation', color: C.warning },
  { n: '5', name: 'Humanizer', desc: 'Sentence variance, contractions,\nrhetorical questions,\nAI detection reduction', color: C.danger },
  { n: '6', name: 'GEO Optimizer', desc: 'Direct-answer blocks,\nFAQ schema, entity mentions\nfor ChatGPT/Perplexity/SGE', color: '#A78BFA' },
];
const stageW = 2.0;
stages.forEach((st, i) => {
  const x = 0.4 + i * (stageW + 0.04);
  card(s1, x, 1.65, stageW, 2.35, C.card);
  s1.addText(st.n, {
    x, y: 1.72, w: stageW, h: 0.4,
    fontSize: 22, bold: true, color: st.color, align: 'center', fontFace: 'Calibri'
  });
  s1.addText(st.name, {
    x, y: 2.2, w: stageW, h: 0.3,
    fontSize: 10, bold: true, color: C.white, align: 'center', fontFace: 'Calibri'
  });
  s1.addText(st.desc, {
    x, y: 2.58, w: stageW, h: 0.85,
    fontSize: 8.5, color: C.muted, align: 'center', fontFace: 'Calibri'
  });
  // Arrow
  if (i < stages.length - 1) {
    s1.addText('→', { x: x + stageW - 0.05, y: 2.5, w: 0.2, h: 0.3, fontSize: 14, color: C.muted, align: 'center', fontFace: 'Calibri' });
  }
});

// Metrics row
const metrics = [
  ['Keyword Clustering', 'Intent-based (info / txn / nav / comm)'],
  ['SERP Gap Analysis', '8 content gaps, 6 keyword gaps, 82/100 opp score'],
  ['SEO Score Engine', 'Composite: headings 20% · meta 25% · readability 15% · snippet 15% · GEO 10% · links 10%'],
  ['AI Detection', 'Sentence variance + contraction density algorithm'],
];
metrics.forEach(([k, v], i) => {
  const x = 0.4 + i * 3.22;
  card(s1, x, 4.2, 3.1, 0.85, '141720');
  s1.addText(k, { x: x + 0.12, y: 4.27, w: 2.9, h: 0.22, fontSize: 9, bold: true, color: C.primaryL, fontFace: 'Calibri' });
  s1.addText(v, { x: x + 0.12, y: 4.5, w: 2.9, h: 0.42, fontSize: 8, color: C.muted, fontFace: 'Calibri' });
});

sub(s1, 'Live generation powered by Claude (claude-opus-4-6) · Fallback: deterministic template pipeline', 5.25, { size: 10, color: C.accent });

// ── SLIDE 2 — Part 2: Blogy Product Audit ────────────────────────────────────
const s2 = pptx.addSlide();
addBg(s2);

badge(s2, 'PART 2', 0.4, 0.2, C.warning);
heading(s2, 'Blogy Dashboard Audit', 0.55, { size: 28 });
accentLine(s2, 1.15);
sub(s2, 'Overall score: 61/100 (C+)  ·  "Strong PMF but UX/SEO friction limiting growth. Can reach 85+ in one sprint."', 1.25, { size: 12 });

// Bugs column
card(s2, 0.4, 1.65, 4.1, 4.1);
s2.addText('🐛  Critical Bugs', { x: 0.55, y: 1.72, w: 3.8, h: 0.3, fontSize: 12, bold: true, color: C.white, fontFace: 'Calibri' });
const bugs = [
  ['CRITICAL', 'SPA blank HTML — no SSR (dashboard invisible to crawlers)', C.danger],
  ['HIGH', 'Typo "Autmate" in primary H1 — damages trust immediately', C.warning],
  ['HIGH', 'No canonical tag → duplicate content indexing risk', C.warning],
  ['HIGH', 'No sitemap.xml in robots.txt → slow crawl discovery', C.warning],
  ['MED', 'No INR pricing shown → conversion barrier for Indian buyers', C.muted],
  ['MED', 'Blog pages may not be indexed (CSR rendering)', C.muted],
  ['MED', 'No sticky mobile nav — navigation disappears on scroll', C.muted],
  ['LOW', 'Missing alt text on integration logos (accessibility gap)', C.muted],
];
bugs.forEach(([sev, desc, col], i) => {
  s2.addText(`• ${sev}`, { x: 0.55, y: 2.08 + i * 0.42, w: 0.85, h: 0.35, fontSize: 8, bold: true, color: col, fontFace: 'Calibri' });
  s2.addText(desc, { x: 1.4, y: 2.08 + i * 0.42, w: 2.9, h: 0.35, fontSize: 8, color: C.text, fontFace: 'Calibri' });
});

// Features column
card(s2, 4.65, 1.65, 3.95, 2.0);
s2.addText('💡  Top Feature Opportunities', { x: 4.8, y: 1.72, w: 3.65, h: 0.3, fontSize: 12, bold: true, color: C.white, fontFace: 'Calibri' });
const feats = [
  ['#1', 'AI Headline A/B Testing Engine', 'High / Med'],
  ['#2', 'Competitor Rank Tracker', 'High / High'],
  ['#3', 'GEO Score Dashboard', 'High / Med'],
  ['#4', 'Content Calendar Intelligence', 'Med / Med'],
  ['#5', 'Blog→LinkedIn Carousel Converter', 'Med / Low'],
];
feats.forEach(([n, name, effort], i) => {
  s2.addText(`${n}  ${name}`, { x: 4.8, y: 2.1 + i * 0.29, w: 3.1, h: 0.26, fontSize: 8.5, color: C.text, fontFace: 'Calibri' });
  s2.addText(effort, { x: 7.9, y: 2.1 + i * 0.29, w: 0.65, h: 0.26, fontSize: 7.5, color: C.muted, align: 'right', fontFace: 'Calibri' });
});

// SEO risks + positioning column
card(s2, 4.65, 3.78, 3.95, 2.0);
s2.addText('🎯  Proposed Repositioning', { x: 4.8, y: 3.85, w: 3.65, h: 0.3, fontSize: 12, bold: true, color: C.white, fontFace: 'Calibri' });
s2.addText('"AI blog automation for startups"', { x: 4.8, y: 4.22, w: 3.65, h: 0.28, fontSize: 9, color: C.warning, fontFace: 'Calibri' });
s2.addText('→', { x: 4.8, y: 4.52, w: 0.25, h: 0.28, fontSize: 12, color: C.accent, fontFace: 'Calibri' });
s2.addText('"India\'s first full-stack Organic Growth Engine\n— from keyword to ranking, on autopilot"', { x: 5.1, y: 4.52, w: 3.35, h: 0.55, fontSize: 9.5, bold: true, color: C.primaryL, fontFace: 'Calibri' });
s2.addText('Funnel fix: add INR pricing + demo video above fold = est. +15–20% conversion rate', { x: 4.8, y: 5.2, w: 3.65, h: 0.35, fontSize: 8.5, color: C.muted, fontFace: 'Calibri' });

// Scalability summary
card(s2, 8.75, 1.65, 4.15, 4.1, '141720');
s2.addText('📐  Scalability Architecture', { x: 8.9, y: 1.72, w: 3.85, h: 0.3, fontSize: 12, bold: true, color: C.white, fontFace: 'Calibri' });
const tiers = [
  ['MVP (Now)', '~500 blogs/day', 'Express monolith · Claude API direct · In-memory cache'],
  ['Phase 2', '~10K blogs/day', 'Bull MQ workers · Redis cache · PostgreSQL · Load balancer'],
  ['Phase 3', '100K+ blogs/day', 'Kubernetes · Kafka microservices · Multi-region Claude routing'],
];
tiers.forEach(([tier, cap, stack], i) => {
  const y = 2.12 + i * 1.15;
  s2.addText(tier, { x: 8.9, y, w: 1.4, h: 0.25, fontSize: 9, bold: true, color: [C.muted, C.warning, C.accent][i], fontFace: 'Calibri' });
  s2.addText(cap, { x: 10.35, y, w: 2.4, h: 0.25, fontSize: 9, color: C.text, align: 'right', fontFace: 'Calibri' });
  s2.addText(stack, { x: 8.9, y: y + 0.27, w: 3.85, h: 0.55, fontSize: 7.5, color: C.muted, fontFace: 'Calibri' });
  if (i < 2) s2.addShape(pptx.ShapeType.rect, { x: 8.9, y: y + 0.87, w: 3.85, h: 0.015, fill: { color: C.primary, transparency: 70 } });
});
s2.addText('Rate-limit: Token bucket (Redis) · Circuit breaker · Priority queue for paying customers', {
  x: 8.9, y: 5.4, w: 3.85, h: 0.28, fontSize: 7.5, color: C.muted, fontFace: 'Calibri'
});

// ── SLIDE 3 — Part 3: Blog Creation & SEO ────────────────────────────────────
const s3 = pptx.addSlide();
addBg(s3);

badge(s3, 'PART 3', 0.4, 0.2, C.accent);
heading(s3, 'Blog Creation & SEO Validation', 0.55, { size: 28 });
accentLine(s3, 1.15);
sub(s3, 'Two SEO-optimized blogs generated via 6-stage pipeline, validated with composite scoring, published on 5 approved platforms.', 1.25, { size: 12 });

// Blog 1 card
card(s3, 0.4, 1.65, 6.0, 3.5);
badge(s3, 'BLOG 1 · BRAND AUTHORITY', 0.55, 1.75, C.primary);
s3.addText('Blogy – Best AI Blog Automation Tool in India', {
  x: 0.55, y: 2.1, w: 5.7, h: 0.5,
  fontSize: 13, bold: true, color: C.white, fontFace: 'Calibri'
});
const b1metrics = [
  ['Word Count', '2,210'], ['SEO Grade', 'A (87)'], ['Readability', '72/100'],
  ['Snippet Ready', '87%'], ['GEO Score', '80/100'], ['AI Detection', '28% AI / 72% Natural'],
];
b1metrics.forEach(([k, v], i) => {
  const col = i % 2 === 0;
  const x = col ? 0.55 : 3.3;
  const y = 2.7 + Math.floor(i / 2) * 0.42;
  s3.addText(`${k}:`, { x, y, w: 1.4, h: 0.32, fontSize: 9, color: C.muted, fontFace: 'Calibri' });
  s3.addText(v, { x: x + 1.42, y, w: 1.4, h: 0.32, fontSize: 9, bold: true, color: C.accent, fontFace: 'Calibri' });
});
// Published on
s3.addText('Published on:', { x: 0.55, y: 4.0, w: 1.2, h: 0.25, fontSize: 8.5, color: C.muted, fontFace: 'Calibri' });
['Medium', 'LinkedIn', 'WordPress', 'Substack', 'Hashnode'].forEach((p, i) => {
  s3.addText(p, { x: 0.55 + i * 1.09, y: 4.28, w: 1.0, h: 0.22, fontSize: 8, color: C.accent, fontFace: 'Calibri', bold: true });
});

// Blog 2 card
card(s3, 6.7, 1.65, 6.0, 3.5);
badge(s3, 'BLOG 2 · THOUGHT LEADERSHIP', 6.85, 1.75, C.accent);
s3.addText('How Blogy is Disrupting Martech – Organic Traffic on Autopilot, Cheapest SEO', {
  x: 6.85, y: 2.1, w: 5.7, h: 0.5,
  fontSize: 13, bold: true, color: C.white, fontFace: 'Calibri'
});
const b2metrics = [
  ['Word Count', '2,340'], ['SEO Grade', 'A (89)'], ['Readability', '74/100'],
  ['Snippet Ready', '87%'], ['GEO Score', '85/100'], ['AI Detection', '25% AI / 75% Natural'],
];
b2metrics.forEach(([k, v], i) => {
  const col = i % 2 === 0;
  const x = col ? 6.85 : 9.6;
  const y = 2.7 + Math.floor(i / 2) * 0.42;
  s3.addText(`${k}:`, { x, y, w: 1.4, h: 0.32, fontSize: 9, color: C.muted, fontFace: 'Calibri' });
  s3.addText(v, { x: x + 1.42, y, w: 1.4, h: 0.32, fontSize: 9, bold: true, color: C.primaryL, fontFace: 'Calibri' });
});
s3.addText('Published on:', { x: 6.85, y: 4.0, w: 1.2, h: 0.25, fontSize: 8.5, color: C.muted, fontFace: 'Calibri' });
['Medium', 'LinkedIn', 'WordPress', 'Dev.to', 'Substack'].forEach((p, i) => {
  s3.addText(p, { x: 6.85 + i * 1.09, y: 4.28, w: 1.0, h: 0.22, fontSize: 8, color: C.primaryL, fontFace: 'Calibri', bold: true });
});

// SEO scoring breakdown
card(s3, 0.4, 5.35, 12.3, 1.45, '141720');
s3.addText('SEO Scoring Methodology (custom engine + Claude AI Audit)', {
  x: 0.55, y: 5.42, w: 7, h: 0.28, fontSize: 10, bold: true, color: C.white, fontFace: 'Calibri'
});
const components = [
  ['Meta Tags', '25%'], ['Heading Hierarchy', '20%'], ['Readability (FK)', '15%'],
  ['Snippet Readiness', '15%'], ['GEO Score', '10%'], ['Internal Linking', '10%'], ['Word Count', '5%'],
];
components.forEach(([k, w], i) => {
  s3.addText(`${k} · ${w}`, { x: 0.55 + i * 1.72, y: 5.8, w: 1.65, h: 0.25, fontSize: 7.5, color: C.muted, fontFace: 'Calibri', align: 'center' });
  s3.addShape(pptx.ShapeType.rect, { x: 0.55 + i * 1.72, y: 6.1, w: 1.5, h: 0.07, fill: { color: C.primary, transparency: 60 } });
  const fillW = parseFloat(w) / 100 * 1.5;
  s3.addShape(pptx.ShapeType.rect, { x: 0.55 + i * 1.72, y: 6.1, w: fillW, h: 0.07, fill: { color: C.primary } });
});

// ── SLIDE 4 — Live Demo & Technical Walkthrough ───────────────────────────────
const s4 = pptx.addSlide();
addBg(s4);

badge(s4, 'LIVE DEMO', 0.4, 0.2, C.danger);
heading(s4, 'Technical Walkthrough & Demo Flow', 0.55, { size: 28 });
accentLine(s4, 1.15);
sub(s4, 'Prototype is live at localhost:5173 (client) + localhost:3001 (API). Steps to demo:', 1.25, { size: 12 });

const demoSteps = [
  { step: '01', label: 'Dashboard', desc: 'Show 6-stage pipeline health, Part 1–3 progress, KPI stats overview' },
  { step: '02', label: 'Keyword Engine', desc: 'Enter any keyword → cluster by intent → view SERP gap report + traffic potential' },
  { step: '03', label: 'Custom Blog Generate', desc: 'Enter novel keyword → Claude fires 6-stage prompt → blog appears live in < 15s' },
  { step: '04', label: 'Part 3 Blogs', desc: 'Load Blog 1 & Blog 2 → show published URLs on 5 platforms → view meta + schema' },
  { step: '05', label: 'SEO Report', desc: 'Run full SEO + AI audit → SEMrush-equivalent score, E-E-A-T, snippet strategy, GEO readiness' },
  { step: '06', label: 'Product Audit', desc: 'Walk through 8 bugs, funnel friction map, 6 features, scalability architecture tiers' },
];
demoSteps.forEach((d, i) => {
  const col = i < 3 ? 0 : 1;
  const row = i % 3;
  const x = 0.4 + col * 6.55;
  const y = 1.7 + row * 1.5;
  card(s4, x, y, 6.25, 1.35);
  s4.addText(d.step, { x: x + 0.2, y: y + 0.15, w: 0.55, h: 0.55, fontSize: 22, bold: true, color: C.primary, fontFace: 'Calibri' });
  s4.addText(d.label, { x: x + 0.85, y: y + 0.15, w: 5.2, h: 0.32, fontSize: 13, bold: true, color: C.white, fontFace: 'Calibri' });
  s4.addText(d.desc, { x: x + 0.85, y: y + 0.5, w: 5.2, h: 0.62, fontSize: 9.5, color: C.muted, fontFace: 'Calibri' });
});

sub(s4, '⚡ Stress-test: enter any novel keyword in "Custom Blog Generator" → live Claude API call → full SEO report auto-generated', 6.9, { size: 11, color: C.accent });

// ── SLIDE 5 — Business Case & Differentiation ────────────────────────────────
const s5 = pptx.addSlide();
addBg(s5);

badge(s5, 'STRATEGY', 0.4, 0.2, C.primaryL);
heading(s5, 'Scalability, Differentiation & ROI Case', 0.55, { size: 28 });
accentLine(s5, 1.15);

// ROI comparison table
card(s5, 0.4, 1.45, 5.7, 3.2);
s5.addText('The ROI Equation (Cost Per Organic Visit)', { x: 0.55, y: 1.52, w: 5.4, h: 0.3, fontSize: 11, bold: true, color: C.white, fontFace: 'Calibri' });
const roi = [
  ['Channel', 'Monthly Cost', 'Visits/Mo', 'Cost/Visit'],
  ['SEO Agency', '₹75,000', '2,000–5,000', '₹15–₹37'],
  ['In-house Writer', '₹40,000', '800–2,000', '₹20–₹50'],
  ['Google Ads', '₹50,000', '5,000 (paid)', '₹10 (stops)'],
  ['Blogy', '<₹10,000', '3,000–8,000', '₹1.25–₹3.33 ✓'],
];
roi.forEach(([a, b, c, d], i) => {
  const y = 1.9 + i * 0.35;
  const isHeader = i === 0;
  const isBlogy = i === 4;
  const col = isHeader ? C.muted : isBlogy ? C.accent : C.text;
  const fw = isHeader || isBlogy;
  [[a, 0], [b, 1.45], [c, 2.9], [d, 4.35]].forEach(([txt, dx]) => {
    s5.addText(txt, { x: 0.55 + dx, y, w: 1.38, h: 0.3, fontSize: isHeader ? 8 : 9, bold: fw, color: col, fontFace: 'Calibri' });
  });
  if (isBlogy) s5.addShape(pptx.ShapeType.rect, { x: 0.4, y: y - 0.02, w: 5.7, h: 0.34, fill: { color: C.accent, transparency: 88 } });
});
s5.addText('Compounding effect: a blog published today earns traffic for years — ads stop the moment you pause budget.', {
  x: 0.55, y: 3.7, w: 5.4, h: 0.45, fontSize: 8.5, color: C.muted, fontFace: 'Calibri'
});

// Differentiation
card(s5, 6.35, 1.45, 6.55, 3.2);
s5.addText('Why Blogy Wins vs. Jasper / Copy.ai / WriteSonic', { x: 6.5, y: 1.52, w: 6.2, h: 0.3, fontSize: 11, bold: true, color: C.white, fontFace: 'Calibri' });
const diff = [
  ['End-to-end pipeline', 'Only tool: keyword → AI gen → CMS publish (no manual steps)'],
  ['India-first pricing', 'INR pricing · Hindi/Hinglish · India keyword data'],
  ['GEO optimization', 'Built-in AI engine readiness (Perplexity, ChatGPT, SGE)'],
  ['No-code setup', '<15 min from signup to first auto-published blog'],
  ['Lowest cost/visit', '₹1.25–₹3.33 vs ₹15–₹50 for all alternatives'],
];
diff.forEach(([k, v], i) => {
  s5.addText(`✓  ${k}`, { x: 6.5, y: 1.92 + i * 0.44, w: 2.1, h: 0.3, fontSize: 9, bold: true, color: C.primaryL, fontFace: 'Calibri' });
  s5.addText(v, { x: 8.65, y: 1.92 + i * 0.44, w: 4.1, h: 0.3, fontSize: 8.5, color: C.text, fontFace: 'Calibri' });
});

// Metrics row
const kpis = [
  ['87/100', 'Avg SEO Score', C.accent],
  ['87%', 'Snippet Readiness', C.primaryL],
  ['26%', 'Avg AI Detection', C.warning],
  ['85/100', 'GEO Readiness', '#A78BFA'],
];
kpis.forEach(([v, l, col], i) => {
  const x = 0.4 + i * 3.21;
  card(s5, x, 4.85, 3.05, 1.2, '141720');
  s5.addText(v, { x, y: 4.95, w: 3.05, h: 0.55, fontSize: 28, bold: true, color: col, align: 'center', fontFace: 'Calibri' });
  s5.addText(l, { x, y: 5.55, w: 3.05, h: 0.3, fontSize: 9, color: C.muted, align: 'center', fontFace: 'Calibri' });
});

sub(s5, 'Organic traffic is the only marketing channel that compounds — every blog published today earns for years.', 6.35, { size: 12, color: C.accent });

// ── CLOSING ───────────────────────────────────────────────────────────────────
const closing = pptx.addSlide();
addBg(closing);

closing.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 0.08, fill: { color: C.primary } });
closing.addShape(pptx.ShapeType.rect, { x: 0, y: 7.42, w: 13.33, h: 0.08, fill: { color: C.primary } });

closing.addText('Thank You', { x: 0.6, y: 1.5, w: 12, h: 1.0, fontSize: 52, bold: true, color: C.white, fontFace: 'Calibri' });
closing.addText('Bizmark\'26 — Prompt & Profit', { x: 0.6, y: 2.6, w: 8, h: 0.4, fontSize: 18, color: C.primaryL, fontFace: 'Calibri' });

closing.addShape(pptx.ShapeType.rect, { x: 0.6, y: 3.15, w: 12.1, h: 0.015, fill: { color: C.primary, transparency: 60 } });

const bullets = [
  ['Part 1', 'AI Blog Engine — 6-stage structured prompt pipeline with live Claude API integration'],
  ['Part 2', 'Blogy Audit — 8 bugs, 6 feature ideas, full scalability architecture, funnel fix roadmap'],
  ['Part 3', '2 SEO-optimized blogs (Grade A) published on 5 approved platforms, AI-audited'],
];
bullets.forEach(([label, text], i) => {
  closing.addText(label, { x: 0.6, y: 3.4 + i * 0.65, w: 1.0, h: 0.38, fontSize: 11, bold: true, color: C.primaryL, fontFace: 'Calibri' });
  closing.addText(text, { x: 1.65, y: 3.4 + i * 0.65, w: 10.7, h: 0.38, fontSize: 11, color: C.text, fontFace: 'Calibri' });
});

closing.addText('Live prototype: localhost:5173  ·  API: localhost:3001  ·  Source: /New folder (3)', {
  x: 0.6, y: 5.6, w: 12, h: 0.3, fontSize: 10, color: C.muted, fontFace: 'Calibri'
});
closing.addText('Powered by Claude (Anthropic) · React 19 · Express.js · Custom SEO Engine', {
  x: 0.6, y: 5.95, w: 12, h: 0.28, fontSize: 10, color: C.muted, fontFace: 'Calibri'
});

// ── Save ──────────────────────────────────────────────────────────────────────
const filename = 'TeamName_P&P.pptx';
pptx.writeFile({ fileName: filename })
  .then(() => console.log(`\n✅  Presentation saved: ${filename}\n`))
  .catch(err => { console.error('Error saving:', err); process.exit(1); });
