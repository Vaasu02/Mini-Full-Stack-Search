import { AlertCircle, SearchX } from 'lucide-react';

export default function StatusMessage({ type, message }) {
    if (type === 'error') {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-red-400 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <AlertCircle className="w-12 h-12 mb-4 opacity-80" />
                <p className="text-lg font-medium">{message}</p>
            </div>
        );
    }

    if (type === 'empty') {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-slate-500 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <SearchX className="w-12 h-12 mb-4 opacity-50" />
                <p className="text-lg font-medium">{message}</p>
                <p className="text-sm mt-2">Try adjusting your search terms.</p>
            </div>
        );
    }

    return null;
}
