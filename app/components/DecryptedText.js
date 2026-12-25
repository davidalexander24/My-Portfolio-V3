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
    let revealed = 0;
    const timer = setInterval(() => {
      revealed += 1;
      setShown(text.slice(0, revealed) + scramble(text.slice(revealed)));
      if (revealed >= text.length) clearInterval(timer);
    }, SPEED);
    return () => clearInterval(timer);
  }, [text]);

  // A screen reader gets the real text. The moving letters are one piece of text
  // per colour: with one element per letter, every change counted as a layout shift.
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {shown.slice(0, splitAt)}
        {splitAt < text.length && <span className={splitClassName}>{shown.slice(splitAt)}</span>}
      </span>
    </span>
  );
}
