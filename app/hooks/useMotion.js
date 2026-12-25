"use client";
import { useSyncExternalStore } from 'react';

// Whether things on the page may move by themselves: the videos, the background
// and the chat badge. The system setting for reduced motion decides, until the
// visitor uses the switch.
let choice = null;
const listeners = new Set();
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)');
const isMoving = () => choice ?? !reducedMotion().matches;

function subscribe(listener) {
  const system = reducedMotion();
  listeners.add(listener);
  system.addEventListener('change', listener);
  return () => {
    listeners.delete(listener);
    system.removeEventListener('change', listener);
  };
}

export function toggleMotion() {
  choice = !isMoving();
  // For animations that only exist in CSS (see globals.css).
  document.documentElement.classList.toggle('motion-off', !choice);
  listeners.forEach((listener) => listener());
}

export const useMotion = () => useSyncExternalStore(subscribe, isMoving, () => true);
