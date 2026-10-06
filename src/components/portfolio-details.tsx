import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import dockIcons from '@/assets/dock-icons.png';

const spring = { stiffness: 260, damping: 30, mass: 0.5 };

export function DockIcon({ index }: { index: number }) {
  return <span className={`dock-art dock-art-${index}`} aria-hidden="true"><img src={dockIcons} alt="" width={1536} height={512} loading="lazy" /></span>;
}

export function FollowingEyes({ cursor = false, className = '' }: { cursor?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const opacity = useMotionValue(cursor ? 0 : 1);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const pupilX = useSpring(px, spring);
  const pupilY = useSpring(py, spring);
  useEffect(() => {
    if (reduce) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      if (cursor) {
        x.set(event.clientX + 20); y.set(event.clientY + 20); opacity.set(1);
        px.set(3); py.set(2);
      } else {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const angle = Math.atan2(event.clientY - rect.top - rect.height / 2, event.clientX - rect.left - rect.width / 2);
        px.set(Math.cos(angle) * 5); py.set(Math.sin(angle) * 6);
      }
    };
    const leave = () => { if (cursor) opacity.set(0); else { px.set(0); py.set(0); } };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, [cursor, reduce, x, y, px, py, opacity]);
  return <motion.div ref={ref} aria-hidden="true" className={`following-eyes ${cursor ? 'cursor-eyes' : ''} ${className}`} style={cursor ? { x: sx, y: sy, opacity } : undefined}>{[0, 1].map(i => <span className="eye-white" key={i}><motion.i className="eye-pupil" style={{ x: pupilX, y: pupilY }} /></span>)}</motion.div>;
}

export function PaperDecor() {
  return <div className="paper-decor" aria-hidden="true"><span className="doodle doodle-loop">♧</span><span className="doodle doodle-squiggle">〰</span><span className="doodle doodle-spark">✳</span><span className="doodle doodle-cloud">☁</span><span className="doodle doodle-confetti">⌁</span><FollowingEyes className="paper-eyes" /></div>;
}