import { motion } from 'framer-motion';

function Star({ className = '', delay = 0 }: { className?: string; delay?: number }) {
    return (
        <motion.svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`pointer-events-none absolute fill-amber-300 drop-shadow-[0_0_12px_rgba(252,211,77,0.5)] ${className}`}
            initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
            animate={{ opacity: [0.35, 0.45, 0.35], scale: 1, rotate: 0 }}
            transition={{
                opacity: { duration: 3, repeat: Infinity, delay },
                scale: { duration: 0.8, delay },
                rotate: { duration: 0.8, delay },
            }}
        >
            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </motion.svg>
    );
}

export default function ExperienceHero({ title, subtitle }: { title: string; subtitle: string }) {
    return (
        <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-teal-800 px-6 pt-16 pb-24 text-center text-white"
        >
            <motion.div
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 0.45 }}
                transition={{ duration: 1.4 }}
                className="pointer-events-none absolute top-4 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-300 to-orange-500 blur-sm sm:h-64 sm:w-64"
            />
            <Star className="top-6 left-[6%] h-8 w-8 sm:h-12 sm:w-12" delay={0.2} />
            <Star className="top-6 right-[6%] h-8 w-8 sm:h-12 sm:w-12" delay={0.5} />
            <Star className="bottom-4 left-1/2 h-8 w-8 -translate-x-1/2 sm:bottom-6 sm:h-12 sm:w-12" delay={0.8} />

            <div className="relative z-10 mx-auto max-w-5xl">
                <h1 className="font-serif text-4xl leading-tight font-bold sm:text-5xl">{title}</h1>
                <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">{subtitle}</p>
            </div>

            <svg className="absolute bottom-0 left-0 block h-16 w-full" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 80 C 240 20, 480 140, 720 80 S 1200 20, 1440 80 L1440 160 L0 160 Z" fill="#0f766e" opacity="0.55" />
                <path d="M0 105 C 300 60, 540 150, 800 105 S 1220 70, 1440 110 L1440 160 L0 160 Z" fill="#0e4f5c" opacity="0.8" />
                <path d="M0 130 C 360 100, 620 160, 960 130 S 1300 110, 1440 135 L1440 160 L0 160 Z" fill="#0A6CE1" />
            </svg>
        </motion.header>
    );
}