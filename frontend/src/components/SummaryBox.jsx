import { Sparkles } from 'lucide-react';

export default function SummaryBox({ summary, sources }) {
    if (!summary) return null;

    return (
        <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-2xl p-6 mb-8 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-3 text-indigo-300">
                <Sparkles className="w-5 h-5" />
                <h2 className="font-semibold text-sm uppercase tracking-wider">AI Summary</h2>
            </div>
            <p className="text-slate-200 leading-relaxed mb-4">
                {summary}
            </p>
            {sources && sources.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span>Sources:</span>
                    <div className="flex gap-2">
                        {sources.map((source) => (
                            <span key={source} className="bg-slate-800/50 border border-white/5 px-2 py-0.5 rounded text-xs font-mono">
                                #{source}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
