const { searchFaqs } = require('../services/searchService');

const search = (req, res) => {
    const { query } = req.body;

    // Error Handling: Empty query
    if (!query || typeof query !== 'string' || query.trim() === '') {
        return res.status(400).json({ error: 'Query is required.' });
    }

    try {
        const { results, summary, sources } = searchFaqs(query);

        // Empty State: No matches
        if (results.length === 0) {
            return res.status(200).json({
                results: [],
                message: 'No matches found for your query.',
                summary: '',
                sources: []
            });
        }

        // Success Response
        res.status(200).json({
            results,
            summary,
            sources
        });
    } catch (error) {
        console.error('Search Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

module.exports = { search };
