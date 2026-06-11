import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props {
  children: ReactNode;
  className?: string;
  gold?: boolean;
  delay?: number;
}

export default function GlassCard({ children, className = '', gold = false, delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={`
        rounded-2xl p-6 backdrop-blur-md
        ${gold
          ? 'bg-gold/5 border border-gold/30'
          : 'bg-white/[0.04] border border-white/[0.08]'
        }
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
