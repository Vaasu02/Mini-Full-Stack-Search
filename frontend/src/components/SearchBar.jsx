import { Search } from 'lucide-react';

export default function SearchBar({ query, setQuery, onSearch, isLoading }) {
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            onSearch();
        }
    };

    return (
        <div className="relative w-full max-w-2xl mx-auto mb-12 group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask a question..."
                    className="w-full bg-transparent text-white placeholder-slate-400 px-4 py-3 text-lg focus:outline-none"
                />
                <button
                    onClick={onSearch}
                    disabled={isLoading}
                    className="p-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <Search className="w-6 h-6" />
                    )}
                </button>
            </div>
        </div>
    );
}
