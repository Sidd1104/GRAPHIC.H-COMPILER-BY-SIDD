
import React from 'react';
import { TerminalSquare } from 'lucide-react';

export default function Console({ logs, clearLogs }) {
    return (
        <div className="flex flex-col h-full bg-[#1e1e1e] border-t border-gray-700/50 font-mono text-xs">
            <div className="bg-[#252526] px-4 py-1 flex items-center justify-between border-b border-black/20 select-none">
                <div className="flex items-center gap-2 text-gray-400">
                    <TerminalSquare size={14} />
                    <span>TERMINAL</span>
                </div>
                <button onClick={clearLogs} className="px-2 py-0.5 text-[10px] font-bold bg-white/5 border border-white/10 hover:bg-red-500/20 hover:text-red-300 hover:border-red-500/30 rounded uppercase tracking-wider transition-all text-gray-500">
                    Clear
                </button>
            </div>
            <div className="flex-1 p-2 overflow-y-auto space-y-1 text-gray-300">
                <div className="text-green-500/50 italic">Sidd Magic Compiler v1.0.0 Ready...</div>
                {logs.map((log, i) => (
                    <div key={i} className={`${log.type === 'error' ? 'text-red-400' : 'text-gray-300'}`}>
                        <span className="opacity-50 mr-2">[{new Date().toLocaleTimeString()}]</span>
                        {log.msg}
                    </div>
                ))}
            </div>
        </div>
    );
}
