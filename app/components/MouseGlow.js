"use client";

// Writes the mouse position straight into two CSS variables on the element. The
// glow is drawn by CSS, so React has nothing to render when the mouse moves.
function followMouse(event) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
}

export default function MouseGlow({ className, children }) {
    return <div className={className} onMouseMove={followMouse}>{children}</div>;
}
