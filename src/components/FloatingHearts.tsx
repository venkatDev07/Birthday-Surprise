import { motion } from 'framer-motion';

const HEARTS = ['❤️', '💕', '💖', '💗', '🌸', '✨', '💫'];

export default function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-lg select-none"
          style={{ left: `${5 + (i * 7) % 90}%` }}
          initial={{ y: '110vh', opacity: 0, scale: 0.5 }}
          animate={{ y: '-10vh', opacity: [0, 0.7, 0.5, 0], scale: [0.5, 1, 1.1, 0.8] }}
          transition={{
            duration: 4 + (i % 4),
            delay: i * 0.6,
            repeat: Infinity,
            repeatDelay: i * 0.3,
            ease: 'easeInOut',
          }}
        >
          {HEARTS[i % HEARTS.length]}
        </motion.div>
      ))}
    </div>
  );
}
