import { motion, type HTMLMotionProps } from 'framer-motion';

/**
 * The single entrance animation used site-wide: a short fade-and-rise, once.
 * One consistent motion vocabulary instead of a different spring per section.
 */
type RevealProps = HTMLMotionProps<'div'> & { delay?: number; as?: 'div' | 'li' | 'article' };

const Reveal: React.FC<RevealProps> = ({ delay = 0, as = 'div', children, ...rest }) => {
  const Tag = as === 'li' ? motion.li : as === 'article' ? motion.article : motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      {...(rest as object)}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
