/**
 * Keyword Clustering Module
 * Groups seed keywords by semantic intent and calculates traffic potential
 */

// Deterministic pseudo-random from a string — avoids non-repeatable results on re-analysis
function hashFrac(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = (h * 16777619) >>> 0;
  }
  return h / 0xffffffff;
}

const INTENT_MAP = {
  informational: ['how', 'what', 'why', 'guide', 'tutorial', 'tips', 'best', 'top', 'learn', 'understand', 'explained', 'vs'],
  transactional: ['buy', 'price', 'cost', 'cheap', 'affordable', 'discount', 'deal', 'tool', 'software', 'platform', 'service', 'subscribe', 'free trial', 'signup', 'get', 'download'],
  navigational: ['login', 'dashboard', 'blogy', 'website', 'official', 'support', 'contact'],
  commercial: ['best', 'review', 'comparison', 'alternative', 'vs', 'top', 'ranked', 'recommended']
};

const VOLUME_ESTIMATES = {
  'ai blog': { volume: 8100, difficulty: 42, cpc: 3.2 },
  'ai blog automation': { volume: 2400, difficulty: 35, cpc: 4.8 },
  'ai blog writer': { volume: 5400, difficulty: 48, cpc: 5.1 },
  'seo blog tool': { volume: 1900, difficulty: 38, cpc: 6.2 },
  'automated blogging': { volume: 1300, difficulty: 32, cpc: 3.9 },
  'ai content generator': { volume: 12100, difficulty: 55, cpc: 4.7 },
  'blog automation tool india': { volume: 720, difficulty: 22, cpc: 2.8 },
  'best ai blog tool india': { volume: 480, difficulty: 18, cpc: 3.1 },
  'martech tools': { volume: 3600, difficulty: 44, cpc: 7.2 },
  'organic traffic autopilot': { volume: 590, difficulty: 28, cpc: 4.4 },
  'seo automation': { volume: 4400, difficulty: 51, cpc: 8.9 },
  'content marketing automation': { volume: 6600, difficulty: 46, cpc: 9.3 },
  'cheapest seo tool': { volume: 1100, difficulty: 30, cpc: 5.6 },
  'blogy': { volume: 880, difficulty: 15, cpc: 1.2 },
  'blog generation ai': { volume: 2900, difficulty: 40, cpc: 4.3 }
};

function detectIntent(keyword) {
  const kw = keyword.toLowerCase();
  const scores = {};
  for (const [intent, signals] of Object.entries(INTENT_MAP)) {
    scores[intent] = signals.filter(s => kw.includes(s)).length;
  }
  const maxIntent = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return maxIntent[1] > 0 ? maxIntent[0] : 'informational';
}

function getVolumeData(keyword) {
  const kw = keyword.toLowerCase();
  // Exact match
  if (VOLUME_ESTIMATES[kw]) return VOLUME_ESTIMATES[kw];
  // Partial match
  const partial = Object.entries(VOLUME_ESTIMATES).find(([k]) => kw.includes(k) || k.includes(kw));
  if (partial) {
    const f = hashFrac(kw);
    return {
      volume: Math.round(partial[1].volume * (0.5 + f * 0.7)),
      difficulty: partial[1].difficulty + Math.round((f - 0.5) * 10),
      cpc: parseFloat((partial[1].cpc * (0.8 + f * 0.4)).toFixed(2))
    };
  }
  // Default estimate
  const f = hashFrac(kw);
  return {
    volume: Math.round(200 + f * 2000),
    difficulty: Math.round(20 + f * 40),
    cpc: parseFloat((1.5 + f * 5).toFixed(2))
  };
}

function generateRelatedKeywords(seed) {
  const bases = [
    `${seed} tool`,
    `best ${seed}`,
    `${seed} software`,
    `${seed} india`,
    `${seed} for startups`,
    `${seed} automation`,
    `affordable ${seed}`,
    `${seed} review`,
    `how to use ${seed}`,
    `${seed} vs competitors`
  ];
  return bases.slice(0, 6 + Math.floor(Math.random() * 4));
}

function clusterKeywords(keywords) {
  const clusters = {
    informational: [],
    transactional: [],
    navigational: [],
    commercial: []
  };

  for (const kw of keywords) {
    const intent = detectIntent(kw);
    const data = getVolumeData(kw);
    clusters[intent].push({
      keyword: kw,
      intent,
      searchVolume: data.volume,
      difficulty: data.difficulty,
      cpc: data.cpc,
      trafficPotential: Math.round(data.volume * 0.03 * (1 - data.difficulty / 150)),
      priority: data.difficulty < 35 ? 'high' : data.difficulty < 50 ? 'medium' : 'low'
    });
  }

  // Sort by traffic potential within each cluster
  Object.keys(clusters).forEach(k => {
    clusters[k].sort((a, b) => b.trafficPotential - a.trafficPotential);
  });

  return clusters;
}

function generateClusterSummary(clusters) {
  const allKws = Object.values(clusters).flat();
  const totalVolume = allKws.reduce((s, k) => s + k.searchVolume, 0);
  const totalPotential = allKws.reduce((s, k) => s + k.trafficPotential, 0);
  const avgDifficulty = allKws.length > 0
    ? Math.round(allKws.reduce((s, k) => s + k.difficulty, 0) / allKws.length)
    : 0;

  return {
    totalKeywords: allKws.length,
    totalSearchVolume: totalVolume,
    totalTrafficPotential: totalPotential,
    avgDifficulty,
    clusters: {
      informational: clusters.informational.length,
      transactional: clusters.transactional.length,
      navigational: clusters.navigational.length,
      commercial: clusters.commercial.length
    },
    topOpportunities: allKws
      .filter(k => k.priority === 'high')
      .sort((a, b) => b.trafficPotential - a.trafficPotential)
      .slice(0, 5)
  };
}

module.exports = { clusterKeywords, generateRelatedKeywords, generateClusterSummary, detectIntent };
