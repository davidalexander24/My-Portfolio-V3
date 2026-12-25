"use client";
import { useLazyVideo } from '../hooks/useLazyVideo';

export default function ProjectVideo({ name }) {
    const { ref, inView } = useLazyVideo();

    return (
        <video
            ref={ref}
            poster={`/img/posters/${name}.webp`}
            autoPlay
            muted
            loop
            playsInline
            preload={inView ? "auto" : "none"}
            className="w-full aspect-[16/9] object-cover select-none pointer-events-none rounded-[20px]"
        >
            {inView && <source src={`/video/${name}.mp4`} type="video/mp4" />}
        </video>
    );
}
