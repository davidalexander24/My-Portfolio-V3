"use client";
import { IoPauseCircleOutline, IoPlayCircleOutline } from 'react-icons/io5';
import { toggleMotion, useMotion } from '../hooks/useMotion';

export default function MotionSwitch() {
  const moving = useMotion();
  const label = moving ? 'Pause animations' : 'Play animations';
  const Icon = moving ? IoPauseCircleOutline : IoPlayCircleOutline;

  return (
    <button
      type="button"
      onClick={toggleMotion}
      aria-label={label}
      title={label}
      className="ml-auto shrink-0 p-1 rounded-full text-[26px] leading-none grays2 hover:opacity-60 transition-opacity duration-300"
    >
      <Icon aria-hidden="true" />
    </button>
  );
}
