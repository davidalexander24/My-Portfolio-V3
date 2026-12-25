"use client";
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useMotion } from '../hooks/useMotion';

export default function ProjectVideo({ name }) {
    const ref = useRef(null);
    const moving = useMotion();

    // The video loads and plays only on and just outside the screen, and stops beyond.
    useEffect(() => {
        const video = ref.current;
        if (!moving) {
            video.pause();
            return;
        }
        // React leaves "muted" out of the HTML, and browsers only start silent videos.
        video.muted = true;
        const observer = new IntersectionObserver(
            ([entry]) => {
                // A phone in low power mode refuses to play. The poster stays then.
                if (entry.isIntersecting) video.play().catch(() => {});
                else video.pause();
            },
            { rootMargin: '200px' }
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, [moving]);

    return (
        <div className="relative w-full aspect-[16/9] rounded-[20px] overflow-hidden select-none pointer-events-none">
            <Image src={`/img/posters/${name}.webp`} alt="" fill sizes="(min-width: 800px) 740px, 100vw" className="object-cover" />
            <video ref={ref} aria-hidden="true" muted loop playsInline preload="none" className="absolute inset-0 w-full h-full object-cover">
                <source media="(max-width: 640px)" src={`/video/phone/${name}.mp4`} type="video/mp4" />
                <source src={`/video/${name}.mp4`} type="video/mp4" />
            </video>
        </div>
    );
}
