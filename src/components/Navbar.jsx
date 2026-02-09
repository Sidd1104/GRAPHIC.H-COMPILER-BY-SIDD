
import React from 'react';
import { Sparkles, Terminal, Code2 } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between px-6 py-4 bg-black/40 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
            <div className="flex items-center gap-4">
                <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative p-2 bg-black rounded-lg leading-none flex items-center">
                        <Sparkles className="w-6 h-6 text-purple-400 animate-pulse" />
                    </div>
                </div>
                <div>
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 tracking-tight">
                        Sidd Magic
                    </h1>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Ultimate Graphics Simulator</p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <Code2 size={16} /> Snippets
                </a>
                <button className="px-4 py-2 text-xs font-bold text-white bg-white/10 hover:bg-white/20 border border-white/10 rounded-full transition-all flex items-center gap-2 uppercase tracking-wide">
                    <Terminal size={14} />
                    v1.0.0 PRO
                </button>
            </div>
        </nav>
    );
}
