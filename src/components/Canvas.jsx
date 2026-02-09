
import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { GraphicsSystem } from '../lib/graphics';

const CanvasComponent = forwardRef((props, ref) => {
    const canvasRef = useRef(null);
    const visualsRef = useRef(null); // To store the GraphicsSystem instance

    useImperativeHandle(ref, () => ({
        getSystem: () => visualsRef.current,
        getContext: () => canvasRef.current?.getContext('2d')
    }));

    useEffect(() => {
        if (canvasRef.current) {
            visualsRef.current = new GraphicsSystem(canvasRef.current);
        }
    }, []);

    return (
        <div className="relative w-full h-[500px] bg-black border-2 border-slate-700 rounded-lg shadow-2xl overflow-hidden glass-panel">
            <div className="absolute top-0 left-0 px-2 py-1 bg-slate-800/80 text-xs text-cyan-400 font-mono rounded-br-lg z-10">
                Graphics Output (640x480)
            </div>
            <canvas
                ref={canvasRef}
                width={640}
                height={480}
                className="w-full h-full object-contain bg-black"
            />
        </div>
    );
});

export default CanvasComponent;
