import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

import './TextType.css';

export interface TextTypeProps {
  text: string | string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  initialDelay?: number;
  loop?: boolean;
  showCursor?: boolean;
  hideCursorWhenDone?: boolean;
  cursorCharacter?: string;
  className?: string;
  cursorClassName?: string;
  style?: CSSProperties;
  onComplete?: () => void;
}

// Effet machine à écrire : tape chaque phrase, l'efface (si boucle) puis passe à la suivante.
export default function TextType({
  text,
  typingSpeed = 55,
  deletingSpeed = 30,
  pauseDuration = 2000,
  initialDelay = 0,
  loop = false,
  showCursor = true,
  hideCursorWhenDone = false,
  cursorCharacter = '|',
  className = '',
  cursorClassName = '',
  style,
  onComplete
}: TextTypeProps) {
  const sentences = Array.isArray(text) ? text : [text];
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [started, setStarted] = useState(initialDelay === 0);

  const current = sentences[sentenceIndex] ?? '';
  const isLast = sentenceIndex === sentences.length - 1;
  const done = !loop && isLast && length === current.length;

  // Fin de frappe (hors boucle) : prévient le parent une seule fois.
  const completed = useRef(false);
  useEffect(() => {
    if (!done || completed.current) return;
    completed.current = true;
    onComplete?.();
  }, [done, onComplete]);

  useEffect(() => {
    if (started) return;
    const timer = window.setTimeout(() => setStarted(true), initialDelay);
    return () => window.clearTimeout(timer);
  }, [started, initialDelay]);

  useEffect(() => {
    if (!started || done) return;
    let delay = deleting ? deletingSpeed : typingSpeed;
    let step = () => setLength(value => value + (deleting ? -1 : 1));

    if (!deleting && length === current.length) {
      // Phrase complète : pause, puis effacement.
      delay = pauseDuration;
      step = () => setDeleting(true);
    } else if (deleting && length === 0) {
      step = () => {
        setDeleting(false);
        setSentenceIndex(index => (index + 1) % sentences.length);
      };
    }

    const timer = window.setTimeout(step, delay);
    return () => window.clearTimeout(timer);
  }, [started, done, deleting, length, current.length, typingSpeed, deletingSpeed, pauseDuration, sentences.length]);

  const cursorVisible = showCursor && !(hideCursorWhenDone && done);

  return (
    <span className={`text-type ${className}`} style={style}>
      <span className="sr-only">{sentences.join(' ')}</span>
      <span aria-hidden="true">{current.slice(0, length)}</span>
      {cursorVisible && <span className={`text-type__cursor ${cursorClassName}`} aria-hidden="true">{cursorCharacter}</span>}
    </span>
  );
}
