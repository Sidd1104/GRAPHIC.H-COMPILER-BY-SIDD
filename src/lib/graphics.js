
export class GraphicsSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        this.cp = { x: 0, y: 0 }; // Current Position
        this.color = '#ffffff';
        this.bkColor = '#000000';
        this.reset();
    }

    reset() {
        this.ctx.fillStyle = this.bkColor;
        this.ctx.fillRect(0, 0, this.width, this.height);
        this.color = '#ffffff';
        this.cp = { x: 0, y: 0 };
        this.ctx.strokeStyle = this.color;
        this.ctx.fillStyle = this.color;
        this.ctx.lineWidth = 1;
        this.ctx.font = '16px monospace';
    }

    // --- Graphics.h Functions ---

    initgraph() {
        this.reset();
        console.log("Graphics initialized");
    }

    closegraph() {
        console.log("Graphics closed");
    }

    // Drawing
    // Drawing
    line(x1, y1, x2, y2) {
        this.ctx.beginPath();
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.stroke();
        this.cp = { x: x2, y: y2 };
    }

    lineto(x, y) {
        this.line(this.cp.x, this.cp.y, x, y);
    }

    moveto(x, y) {
        this.cp = { x, y };
    }

    circle(x, y, radius) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, 2 * Math.PI);
        this.ctx.stroke();
    }

    arc(x, y, stangle, endangle, radius) {
        this.ctx.beginPath();
        // Convert degrees to radians. BGI 0 is right (0 rad), goes counter-clockwise.
        // Canvas is same.
        this.ctx.arc(x, y, radius, -(stangle * Math.PI / 180), -(endangle * Math.PI / 180), true);
        this.ctx.stroke();
    }

    ellipse(x, y, stangle, endangle, xradius, yradius) {
        this.ctx.beginPath();
        this.ctx.ellipse(x, y, xradius, yradius, 0, -(stangle * Math.PI / 180), -(endangle * Math.PI / 180), true);
        this.ctx.stroke();
    }

    fillellipse(x, y, xradius, yradius) {
        this.ctx.beginPath();
        this.ctx.ellipse(x, y, xradius, yradius, 0, 0, 2 * Math.PI);
        this.ctx.fill();
        this.ctx.stroke();
    }

    rectangle(left, top, right, bottom) {
        this.ctx.beginPath();
        this.ctx.rect(left, top, right - left, bottom - top);
        this.ctx.stroke();
    }

    bar(left, top, right, bottom) {
        this.ctx.fillRect(left, top, right - left, bottom - top);
    }

    drawpoly(num, points) {
        if (num < 2) return;
        this.ctx.beginPath();
        this.ctx.moveTo(points[0], points[1]);
        for (let i = 1; i < num; i++) {
            this.ctx.lineTo(points[i * 2], points[i * 2 + 1]);
        }
        // Connect back to start if it's a closed polygon logic usually implied or explicit
        this.ctx.stroke();
    }

    fillpoly(num, points) {
        if (num < 2) return;
        this.ctx.beginPath();
        this.ctx.moveTo(points[0], points[1]);
        for (let i = 1; i < num; i++) {
            this.ctx.lineTo(points[i * 2], points[i * 2 + 1]);
        }
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();
    }

    getmaxx() { return this.width; }
    getmaxy() { return this.height; }
    getx() { return this.cp.x; }
    gety() { return this.cp.y; }

    // Colors
    setcolor(color) {
        // Map simplified colors to hex or accept hex
        const colorMap = {
            0: '#000000', 'BLACK': '#000000',
            1: '#0000AA', 'BLUE': '#0000AA',
            2: '#00AA00', 'GREEN': '#00AA00',
            3: '#00AAAA', 'CYAN': '#00AAAA',
            4: '#AA0000', 'RED': '#AA0000',
            5: '#AA00AA', 'MAGENTA': '#AA00AA',
            6: '#AA5500', 'BROWN': '#AA5500',
            7: '#AAAAAA', 'LIGHTGRAY': '#AAAAAA',
            8: '#555555', 'DARKGRAY': '#555555',
            9: '#5555FF', 'LIGHTBLUE': '#5555FF',
            10: '#55FF55', 'LIGHTGREEN': '#55FF55',
            11: '#55FFFF', 'LIGHTCYAN': '#55FFFF',
            12: '#FF5555', 'LIGHTRED': '#FF5555',
            13: '#FF55FF', 'LIGHTMAGENTA': '#FF55FF',
            14: '#FFFF55', 'YELLOW': '#FFFF55',
            15: '#FFFFFF', 'WHITE': '#FFFFFF'
        };

        this.color = colorMap[color] || color;
        this.ctx.strokeStyle = this.color;
        this.ctx.fillStyle = this.color;
    }

    setbkcolor(color) {
        const colorMap = {
            0: '#000000', 'BLACK': '#000000',
            // ... same map
            15: '#FFFFFF', 'WHITE': '#FFFFFF'
        };
        this.bkColor = colorMap[color] || color;
        // Note: setbkcolor in BGI doesn't immediately clear, but cleardevice does.
        // We'll mimic immediate effect if cleared, but strictly it sets palette index 0.
        // For sim simplicity, we might not auto-clear.
    }

    cleardevice() {
        this.ctx.fillStyle = this.bkColor;
        this.ctx.fillRect(0, 0, this.width, this.height);
        this.ctx.fillStyle = this.color; // Restore drawing color
    }

    // Text
    settextstyle(font, direction, char_size) {
        // Basic simulation
        // font: 0=Default, 1=Triplex, etc. (Ignored for now, using monospace/sans)
        // direction: 0=Horiz, 1=Vert (Ignored for now)
        // char_size: scale factor
        const fontSize = 16 * (char_size || 1);
        this.ctx.font = `${fontSize}px monospace`;
    }

    outtextxy(x, y, text) {
        this.ctx.fillText(text, x, y);
    }

    // Utils
    delay(ms) {
        // exquisite simulation handled by async runner
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
