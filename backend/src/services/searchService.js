const fs = require('fs');
const path = require('path');

// Load data once at startup
const dataPath = path.join(__dirname, '../../data/faqs.json');
let faqs = [];

try {
  const rawData = fs.readFileSync(dataPath, 'utf-8');
  faqs = JSON.parse(rawData);
} catch (error) {
  console.error('Error loading FAQs:', error);
}

/**
 * Search FAQs based on a query string.
 * @param {string} query - The search query.
 * @returns {Object} - Top matches, summary, and sources.
 */
const searchFaqs = (query) => {
  if (!query) return { results: [], summary: '', sources: [] };

  const normalizedQuery = query.toLowerCase().trim();
  const queryTerms = normalizedQuery.split(/\s+/);

  // Scoring Logic
  const scoredFaqs = faqs.map(faq => {
    let score = 0;
    const titleLower = faq.title.toLowerCase();
    const bodyLower = faq.body.toLowerCase();

    // Exact phrase match bonus
    if (titleLower.includes(normalizedQuery)) score += 50;
    if (bodyLower.includes(normalizedQuery)) score += 20;

    // Keyword matching
    queryTerms.forEach(term => {
      if (titleLower.includes(term)) score += 10;
      if (bodyLower.includes(term)) score += 5;
    });

    return { ...faq, score };
  });

  // Filter and Sort
  const results = scoredFaqs
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3); // Top 3

  // Bonus: Generate Summary and Sources
  const summary = results.map(r => r.body.split('.')[0] + '.').join(' ');
  const sources = results.map(r => r.id);

  // Remove score from final output to keep it clean (optional, but good practice)
  const finalResults = results.map(({ score, ...rest }) => rest);

  return {
    results: finalResults,
    summary,
    sources
  };
};

module.exports = { searchFaqs };
