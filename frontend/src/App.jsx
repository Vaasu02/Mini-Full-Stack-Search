import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ResultCard from './components/ResultCard';
import SummaryBox from './components/SummaryBox';
import StatusMessage from './components/StatusMessage';

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [summary, setSummary] = useState('');
  const [sources, setSources] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setResults([]);
    setSummary('');
    setSources([]);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
      const response = await fetch(`${apiUrl}/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setResults(data.results || []);
      setSummary(data.summary || '');
      setSources(data.sources || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-20 px-4">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 mb-4 tracking-tight pb-2 leading-tight">
            Knowledge Search
          </h1>
          <p className="text-slate-400 text-lg">
            Instant answers from your documentation
          </p>
        </div>

        {/* Search Input */}
        <SearchBar
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
          isLoading={isLoading}
        />

        {/* Content Area */}
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          {error && <StatusMessage type="error" message={error} />}

          {!isLoading && !error && hasSearched && results.length === 0 && (
            <StatusMessage type="empty" message="No matches found" />
          )}

          {!isLoading && !error && results.length > 0 && (
            <>
              <SummaryBox summary={summary} sources={sources} />

              <div className="grid gap-4">
                {results.map((result) => (
                  <ResultCard key={result.id} result={result} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
