
# Sidd Magic - Graphics.h Compiler Simulator

A modern, web-based simulator for legacy C `graphics.h` programming. Built with React, Tailwind CSS, and Three.js.

## Features

- **3D Background**: Immersive starfield effect using Three.js.
- **Glassmorphism UI**: High-end modern interface.
- **Graphics Engine**: Simulates standard BGI functions on HTML5 Canvas.
  - `initgraph`, `closegraph`
  - `line`, `circle`, `rectangle`
  - `setcolor`, `setbkcolor`
  - `outtextxy`
  - `delay` (Async supported)
- **Transpiler**: Converts C-like syntax to executable JavaScript in real-time.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to the local URL provided (usually `http://localhost:5173`).

## Usage

Write your C code in the editor on the left. The simulator supports standard `graphics.h` syntax. Click "Run Code" to execute it on the virtual BGI screen.

Example:
```c
#include <graphics.h>
void main() {
    int gd = DETECT, gm;
    initgraph(&gd, &gm, "");
    
    setcolor(RED);
    circle(320, 240, 100);
    
    closegraph();
}
```
