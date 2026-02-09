
export function transpile(cCode) {
    let jsCode = cCode;

    // 1. Remove includes
    jsCode = jsCode.replace(/#include\s+<.*?>/g, '');

    // 2. Transform main function to async
    // More robust regex for main
    jsCode = jsCode.replace(/(?:void|int)\s+main\s*\([^)]*\)/, 'async function main(g)');

    // 3. Transform variable declarations (simple cases)
    jsCode = jsCode.replace(/\bint\s+/g, 'let ');
    jsCode = jsCode.replace(/\bfloat\s+/g, 'let ');
    jsCode = jsCode.replace(/\bdouble\s+/g, 'let ');
    jsCode = jsCode.replace(/\bchar\s+/g, 'let ');

    // 4. Prefix graphics functions
    const graphicsFuncs = [
        'initgraph', 'closegraph', 'line', 'lineto', 'moveto',
        'circle', 'rectangle', 'bar', 'setcolor', 'setbkcolor',
        'cleardevice', 'outtextxy', 'delay', 'putpixel', 'getpixel',
        'arc', 'ellipse', 'fillellipse', 'drawpoly', 'fillpoly',
        'getmaxx', 'getmaxy', 'getx', 'gety', 'settextstyle'
    ];

    graphicsFuncs.forEach(func => {
        const regex = new RegExp(`\\b${func}\\s*\\(`, 'g');
        if (func === 'delay') {
            jsCode = jsCode.replace(regex, `await g.${func}(`);
        } else {
            jsCode = jsCode.replace(regex, `g.${func}(`);
        }
    });

    // 5. Handle initgraph (&gd, &gm...)
    jsCode = jsCode.replace(/g\.initgraph\s*\(.*?\);/g, 'g.initgraph();');

    // 6. Mock getch
    jsCode = jsCode.replace(/getch\(\);/g, 'await new Promise(r => setTimeout(r, 100)); // getch mock');

    // Definitions for BGI constants
    const constants = `
        const DETECT = 0;
        const Gm = 0;
        
        // Colors
        const BLACK = 0;
        const BLUE = 1;
        const GREEN = 2;
        const CYAN = 3;
        const RED = 4;
        const MAGENTA = 5;
        const BROWN = 6;
        const LIGHTGRAY = 7;
        const DARKGRAY = 8;
        const LIGHTBLUE = 9;
        const LIGHTGREEN = 10;
        const LIGHTCYAN = 11;
        const LIGHTRED = 12;
        const LIGHTMAGENTA = 13;
        const YELLOW = 14;
        const WHITE = 15;

        // Fonts & Direction
        const DEFAULT_FONT = 0;
        const TRIPLEX_FONT = 1;
        const SMALL_FONT = 2;
        const SANS_SERIF_FONT = 3;
        const GOTHIC_FONT = 4;
        
        const HORIZ_DIR = 0;
        const VERT_DIR = 1;
    `;

    return `
    ${constants}
    ${jsCode}
    return main;
    `;
}
