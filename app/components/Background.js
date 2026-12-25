"use client";
import dynamic from 'next/dynamic';

// WebGL draws the background, so there is nothing to put into the HTML, and its
// script can wait until the page works.
const Grainient = dynamic(() => import('./Grainient'), { ssr: false });

export default function Background() {
  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 opacity-50 grainient-bg">
      <Grainient
        color1="#3e3e3e"
        color2="#0a0a0a"
        color3="#424242"
        timeSpeed={0.8}
        warpStrength={0.8}
        warpFrequency={3.0}
        warpSpeed={10}
        warpAmplitude={60.0}
        blendSoftness={0.2}
        rotationAmount={450.0}
        noiseScale={1.4}
        grainAmount={0.05}
        saturation={0.8}
        zoom={0.85}
      />
    </div>
  );
}
