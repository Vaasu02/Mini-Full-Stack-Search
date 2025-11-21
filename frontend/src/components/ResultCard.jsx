import { ArrowUpRight } from 'lucide-react';

export default function ResultCard({ result }) {
    return (
        <div className="group relative bg-white/5 hover:bg-white/10 border border-white/5 hover:border-indigo-500/30 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-slate-100 group-hover:text-indigo-300 transition-colors">
                    {result.title}
                </h3>
                <span className="text-xs font-mono text-slate-500 bg-slate-900/50 px-2 py-1 rounded border border-white/5">
                    ID: {result.id}
                </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
                {result.body}
            </p>
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-5 h-5 text-indigo-400" />
            </div>
        </div>
    );
}
