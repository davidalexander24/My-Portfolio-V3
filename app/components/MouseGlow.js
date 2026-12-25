"use client";
import { useMouseMove } from '../hooks/useMouseMove';

export default function MouseGlow({ className, children }) {
    const { position, handleMouseMove } = useMouseMove();

    return (
        <div
            className={className}
            onMouseMove={handleMouseMove}
            style={{ '--x': `${position.x}px`, '--y': `${position.y}px` }}
        >
            {children}
        </div>
    );
}
