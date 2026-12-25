"use client";

import { useEffect, useState } from 'react';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+';
const SPEED = 40; // ms per letter

const scramble = (text) =>
  text.replace(/\S/g, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]);

// Shows random letters that turn into the text from left to right, once.
// From "splitAt" on, the text gets the class "splitClassName".
export default function DecryptedText({ text, splitAt = text.length, splitClassName }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let revealed = 0;
    const timer = setInterval(() => {
      revealed += 1;
      setShown(text.slice(0, revealed) + scramble(text.slice(revealed)));
      if (revealed >= text.length) clearInterval(timer);
    }, SPEED);
    return () => clearInterval(timer);
  }, [text]);

  // Until the text is there, a screen reader gets the real one. The letters are one
  // piece of text per colour: with one element for each, every change counted as a
  // layout shift.
  const scrambled = shown !== text;
  return (
    <span className="relative inline-block whitespace-nowrap">
      {scrambled && <span className="sr-only">{text}</span>}
      <span aria-hidden={scrambled}>
        {shown.slice(0, splitAt)}
        {splitAt < text.length && <span className={splitClassName}>{shown.slice(splitAt)}</span>}
      </span>
    </span>
  );
}
