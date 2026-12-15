import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const snowflakes = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: (i % 10) * 0.7,
  duration: 8 + (i % 7),
  size: 5 + (i % 9),
}));

const sparkles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${(i * 47) % 100}%`,
  top: `${(i * 31) % 100}%`,
  delay: (i % 8) * 0.5,
}));

export function ChristmasAnimation() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hasShown = sessionStorage.getItem('prince-guards-christmas');

    if (!hasShown) {
      setVisible(true);
      sessionStorage.setItem('prince-guards-christmas', 'true');
    }
  }, []);

  const closeAnimation = () => setVisible(false);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at center, #263e91 0%, #14245e 55%, #091536 100%)',
          }}
        >
          {/* Snowflakes */}
          {snowflakes.map((flake) => (
            <motion.div
              key={flake.id}
              className="absolute top-[-20px] rounded-full bg-white"
              style={{
                left: flake.left,
                width: flake.size,
                height: flake.size,
                opacity: 0.7,
              }}
              animate={{
                y: ['0vh', '110vh'],
                x: [0, 25, -20, 15],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: flake.duration,
                repeat: Infinity,
                delay: flake.delay,
                ease: 'linear',
              }}
            />
          ))}

          {/* Gold Sparkles */}
          {sparkles.map((sparkle) => (
            <motion.div
              key={sparkle.id}
              className="absolute w-1.5 h-1.5 rounded-full bg-[#d4af37]"
              style={{
                left: sparkle.left,
                top: sparkle.top,
                boxShadow: '0 0 12px #d4af37',
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [0.6, 1.5, 0.6],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: sparkle.delay,
              }}
            />
          ))}

          {/* Christmas Content */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative z-10 text-center px-6 w-full max-w-3xl"
          >
            {/* Prince Guards Christmas Logo */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="flex justify-center mb-5 md:mb-7"
            >
              <img
                src="/imports/Prince_Guards_Christmas_Edition.png"
                alt="Prince Guards Christmas Edition"
                className="w-auto h-auto max-w-[230px] max-h-[32vh] md:max-w-[300px] md:max-h-[38vh] object-contain drop-shadow-[0_0_25px_rgba(212,175,55,0.25)]"
              />
            </motion.div>

            <p className="text-[#d4af37] tracking-[0.4em] text-xs md:text-sm mb-5 uppercase">
              Season's Greetings
            </p>

            <h1
              className="text-white text-5xl md:text-7xl font-bold mb-6"
              style={{
                fontFamily: 'Georgia, serif',
                textShadow: '0 0 30px rgba(212,175,55,0.25)',
              }}
            >
              Merry Christmas
            </h1>

            <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-7 rounded-full" />

            <p className="text-white/90 text-base md:text-xl leading-relaxed mb-5">
              May this festive season bring you peace, joy,
              prosperity and happiness.
            </p>

            <p className="text-[#d4af37] text-sm md:text-base tracking-wider mb-10">
              FROM EVERYONE AT PRINCE GUARDS
            </p>

            <motion.button
              onClick={closeAnimation}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="px-10 py-4 rounded-full bg-[#d4af37] text-[#14245e] font-bold tracking-wide shadow-lg hover:bg-[#f0d477] transition-colors"
            >
              ENTER WEBSITE
            </motion.button>

            <p className="text-white/40 text-xs mt-8 tracking-widest">
              PROFESSIONAL SECURITY SERVICES
            </p>
          </motion.div>

          {/* Decorative Border */}
          <div className="absolute inset-4 border border-[#d4af37]/20 rounded-2xl pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
