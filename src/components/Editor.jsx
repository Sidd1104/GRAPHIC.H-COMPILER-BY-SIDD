
import React, { useRef } from 'react';

export default function Editor({ code, setCode }) {
    const textareaRef = useRef(null);

    const handleScroll = (e) => {
        // Sync scroll if we had a separate line number div (simple version here uses one container)
    };

    const lineNumbers = code.split('\n').map((_, i) => i + 1).join('\n');

    return (
        <div className="flex flex-col h-full bg-[#1e1e1e] border border-gray-700/50 rounded-lg shadow-2xl overflow-hidden font-mono text-sm">
            {/* Editor Header */}
            <div className="bg-[#252526] px-4 py-2 flex items-center justify-between border-b border-black/20">
                <div className="flex items-center gap-2">
                    <span className="text-yellow-400">⚡</span>
                    <span className="text-gray-300 text-xs tracking-wide">Awesome.c</span>
                </div>
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
                </div>
            </div>

            {/* Editor Body */}
            <div className="flex-1 relative flex overflow-hidden">
                {/* Line Numbers */}
                <div className="w-12 bg-[#1e1e1e] text-gray-600 text-right pr-3 pt-4 select-none border-r border-gray-800 leading-6">
                    <pre>{lineNumbers}</pre>
                </div>

                {/* Code Area */}
                <textarea
                    ref={textareaRef}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="flex-1 w-full h-full bg-[#1e1e1e] text-[#d4d4d4] p-4 leading-6 resize-none focus:outline-none"
                    spellCheck="false"
                    placeholder="// Create your magic here..."
                    style={{ tabSize: 4 }}
                />
            </div>
        </div>
    );
}
