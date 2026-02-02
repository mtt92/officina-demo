'use client';
import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export default function AnimatedNumber({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const num = parseInt(target);
    const step = Math.max(1, Math.floor(num / 120));
    let cur = 0;
    const id = setInterval(() => {
      cur += step;
      if (cur >= num) { setVal(num); clearInterval(id); } else setVal(cur);
    }, 16);
    return () => clearInterval(id);
  }, [inView, target]);

  return <span ref={ref}>{val}{suffix}</span>;
}
