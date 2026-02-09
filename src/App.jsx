
import React, { useState, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Background from './components/Background';
import Editor from './components/Editor';
import CanvasComponent from './components/Canvas';
import Console from './components/Console';
import { transpile } from './lib/transpiler';
import { Play, RotateCcw, Bug } from 'lucide-react';

const DEFAULT_CODE = `
#include <graphics.h>
#include <conio.h>

void main() {
    int gd = DETECT, gm;
    initgraph(&gd, &gm, "");

    // Border
    setcolor(MAGENTA);
    rectangle(20, 20, getmaxx()-20, getmaxy()-20);

    // Dynamic art
    int x = 320, y = 240;
    int color = 0;
    
    settextstyle(DEFAULT_FONT, HORIZ_DIR, 2);
    outtextxy(240, 400, "SIDD MAGIC PRO");

    for(int i=0; i<30; i++) {
        setcolor( (i % 15) + 1 );
        ellipse(x, y, 0, 360, 100 + i*2, 50 + i);
        delay(50);
    }
    
    setcolor(WHITE);
    outtextxy(260, 430, "DONE");
    
    getch();
    closegraph();
}
`;

function App() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState([]);
  const canvasRef = useRef(null);

  const log = (msg, type = 'info') => {
    setLogs(prev => [...prev, { msg, type }]);
  };

  const clearLogs = () => setLogs([]);

  const runCode = async () => {
    if (isRunning) return;
    setIsRunning(true);
    clearLogs();
    log("Compiling...", 'info');

    try {
      // Instant execution
      // await new Promise(r => setTimeout(r, 600));

      const jsCode = transpile(code);
      log("Build Success. Executing...", 'info');

      // Create a function from the transpiled string
      // eslint-disable-next-line no-new-func
      const runBlock = new Function(jsCode);
      const mainFunc = runBlock();

      const graphicsSystem = canvasRef.current.getSystem();
      if (!graphicsSystem) throw new Error("Graphics system not ready");

      graphicsSystem.reset();

      // Inject standard C math/rand functions if needed to global or scope
      // For now, simple mapping
      // We rely on standard JS Math for simple things, but C rand() needs a shim if used heavily.
      // Let's shim rand() on window or scope if we can, but 'Function' scope is isolated.
      // We can pass helpers or bind them.

      // Let's attach rand to the system or window for simplicity in this demo
      window.rand = () => Math.floor(Math.random() * 32767);
      window.getmaxx = () => graphicsSystem.getmaxx();
      window.getmaxy = () => graphicsSystem.getmaxy();

      await mainFunc(graphicsSystem);
      log("Execution finished.", 'info');

    } catch (err) {
      console.error(err);
      log(`Runtime Error: ${err.message}`, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  const reset = () => {
    const graphicsSystem = canvasRef.current.getSystem();
    graphicsSystem?.reset();
    clearLogs();
    log("Canvas reset.", 'info');
  };

  return (
    <div className="relative min-h-screen text-gray-300 font-sans flex flex-col overflow-y-auto">
      <Background />
      <Navbar />

      <main className="flex-1 flex flex-col lg:flex-row gap-4 p-4 min-h-[calc(100vh-80px)]">

        {/* Left Panel: Editor & Console */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between bg-[#1e1e1e] p-2 rounded-lg border border-white/10 shadow-lg">
            <div className="flex gap-2">
              <button className="p-2 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 rounded text-gray-400 hover:text-white transition-all shadow-sm">
                <Bug size={18} />
              </button>
            </div>
            <div className="flex gap-3">
              <button
                onClick={reset}
                className="px-4 py-1.5 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20 rounded-md transition-all flex items-center gap-2 shadow-sm"
              >
                <RotateCcw size={14} /> Reset
              </button>
              <button
                onClick={runCode}
                disabled={isRunning}
                className={`px-6 py-1.5 text-sm font-bold rounded-md flex items-center gap-2 shadow-lg transition-all border border-transparent ${isRunning ? 'bg-gray-600 cursor-wait' : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white hover:scale-105 shadow-purple-500/20 hover:shadow-purple-500/40'
                  }`}
              >
                <Play size={14} fill="currentColor" /> {isRunning ? 'Running...' : 'Run'}
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col min-h-0 gap-2">
            <div className="flex-2 h-2/3 min-h-0">
              <Editor code={code} setCode={setCode} />
            </div>
            <div className="flex-1 h-1/3 min-h-[150px] bg-[#1e1e1e] rounded-lg border border-gray-700/50 shadow-inner overflow-hidden">
              <Console logs={logs} clearLogs={clearLogs} />
            </div>
          </div>
        </div>

        {/* Right Panel: Output */}
        <div className="flex-1 flex flex-col gap-4 min-w-0 pt-20">          <div className="bg-[#1e1e1e] p-1 rounded-xl border border-white/10 shadow-2xl relative group">
          <div className="absolute -inset-1 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative bg-black rounded-lg overflow-hidden">
            <CanvasComponent ref={canvasRef} />
          </div>
        </div>

          {/* Info Area */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black/40 backdrop-blur border border-white/5 rounded-lg p-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Status</h3>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                <span className="text-sm font-mono text-gray-300">{isRunning ? 'Running System...' : 'Idle'}</span>
              </div>
            </div>
            <div className="bg-black/40 backdrop-blur border border-white/5 rounded-lg p-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Resolution</h3>
              <div className="text-sm font-mono text-gray-300">640 x 480</div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;
