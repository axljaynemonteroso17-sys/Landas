import { Head, Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { dashboard, login, register } from '@/routes';
import  FluxLines  from '@/components/FluxLines';

const islands = [
    {
        key: 'luzon',
        title: 'Luzon',
        text: 'Rice terraces, old stone churches and volcanoes, from Ilocos to Bicol.',
        color: 'from-[#06418a] to-[#0A6CE1]',
        textColor: 'text-white',
    },
    {
        key: 'visayas',
        title: 'Visayas',
        text: 'White beaches, heritage towns and the best food crawls in the country.',
        color: 'from-[#c99a12] to-[#F3BF2F]',
        textColor: 'text-slate-900',
    },
    {
        key: 'mindanao',
        title: 'Mindanao',
        text: 'Surf breaks, durian season and sunrises at the edge of the archipelago.',
        color: 'from-[#8f0909] to-[#D90E0E]',
        textColor: 'text-white',
    },
];

function Star({ className = '', delay = 0 }: { className?: string; delay?: number }) {
    return (
        <motion.svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`absolute fill-amber-300 drop-shadow-[0_0_12px_rgba(252,211,77,0.7)] ${className}`}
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

export default function Welcome() {
    const { auth, currentTeam } = usePage().props;
    const dashboardUrl = currentTeam ? dashboard(currentTeam.slug) : '/';

    return (
        <>
            <Head title="Journey Across the Archipelago" />

            <div className="min-h-screen bg-slate-950 text-white">
                {/* Hero */}
                <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-teal-800">
                    {/* Sun */}
                    <motion.div
                              initial={{ y: 60, opacity: 0 }}
                             animate={{ y: 0, opacity: 0.45 }}
                              transition={{ duration: 1.4 }}
                              className="absolute top-16 left-1/2 h-52 w-52 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-300 to-orange-500 blur-sm sm:top-12 sm:h-80 sm:w-80"
                        />
                        {/* Three stars */}
                                <Star className="top-28 left-[8%] h-8 w-8 sm:top-32 sm:left-[14%] sm:h-12 sm:w-12" delay={0.2} />
                                <Star className="top-28 right-[8%] h-8 w-8 sm:top-32 sm:right-[14%] sm:h-12 sm:w-12" delay={0.5} />
                                <Star className="bottom-44 left-1/2 h-8 w-8 -translate-x-1/2 sm:bottom-52 sm:h-12 sm:w-12" delay={0.8} 
                             />

                    <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                        <span className="font-serif text-lg font-semibold tracking-wide">Landas</span>
                        <nav className="flex items-center gap-3 text-sm">
                            {auth.user ? (
                                <Link
                                    href={dashboardUrl}
                                    className="rounded-full border border-white/40 px-5 py-1.5 hover:bg-white/10"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link href={login()} className="rounded-full px-4 py-1.5 hover:bg-white/10">
                                        Log in
                                    </Link>
                                    <Link
                                        href={register()}
                                        className="rounded-full border border-white/40 px-5 py-1.5 hover:bg-white/10"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </nav>
                    </header>

                    <div className="relative z-10 mx-auto max-w-3xl px-6 pt-16 pb-56 text-center sm:pt-24 sm:pb-64">
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-sm tracking-[0.3em] text-amber-300 uppercase"
                        >
                            7,641 islands · one story
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.7 }}
                            className="mt-4 font-serif text-4xl font-bold sm:text-6xl"
                        >
                            Journey Across the Archipelago
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.7 }}
                            className="mx-auto mt-5 max-w-xl text-lg text-slate-200"
                        >
                            Travel from Luzon to the Visayas to Mindanao, and pin the places that matter to you using official
                            Philippine Standard Geographic Code (PSGC) data.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7, duration: 0.7 }}
                            className="mt-8 flex flex-wrap justify-center gap-3"
                        >
                            <Link
                                href={auth.user ? '/journey' : register()}
                                className="rounded-full bg-orange-500 px-7 py-3 font-medium text-white shadow-lg hover:bg-orange-400"
                            >
                                Start your journey
                            </Link>
                            {!auth.user && (
                                <Link
                                    href={login()}
                                    className="rounded-full border border-white/40 px-7 py-3 font-medium hover:bg-white/10"
                                >
                                    I already have an account
                                </Link>
                            )}
                        </motion.div>
                    </div>

                    {/* Waves */}
                    <svg
                        className="absolute bottom-0 left-0 w-full"
                        viewBox="0 0 1440 160"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M0 80 C 240 20, 480 140, 720 80 S 1200 20, 1440 80 L1440 160 L0 160 Z"
                            fill="#0f766e"
                            opacity="0.55"
                        />
                        <path
                            d="M0 105 C 300 60, 540 150, 800 105 S 1220 70, 1440 110 L1440 160 L0 160 Z"
                            fill="#0e4f5c"
                            opacity="0.8"
                        />
                        <path d="M0 130 C 360 100, 620 160, 960 130 S 1300 110, 1440 135 L1440 160 L0 160 Z" fill="#020617" />
                    </svg>
                </section>

                    {/* Shared background for the island groups and how-it-works sections */}
                <div className="relative overflow-hidden">
                    <div className="absolute inset-0">
                        <FluxLines
                            colors={['#ce1126', '#0000ff', '#ffffff']}
                            glow={2}
                            rimWidth={0.2}
                            lineWidth={1}
                            flowDirection="down"
                            mouseInteraction
                            clickSwirl
                            speed={0.5}
                            scale={1.6}
                            turbulence={1}
                            fluidity={0.1}
                            sharpness={2.5}
                            shimmer={1.5}
                            mouseStrength={1}
                            mouseRadius={0.35}
                            intro
                            lightMode={false}
                        />
                    </div>

                    <div className="pointer-events-none relative z-10">
                        {/* Three island groups */}
                        <section className="mx-auto max-w-6xl px-6 py-16">
                            <h2 className="text-center font-serif text-3xl font-bold">Three island groups, one journey</h2>
                            <p className="mx-auto mt-3 max-w-2xl text-center text-slate-300">
                                Follow the story from north to south, then save your own experiences along the way.
                            </p>

                            <div className="mt-10 grid gap-5 md:grid-cols-3">
                                {islands.map((island, i) => (
                                    <motion.div
                                        key={island.key}
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.3 }}
                                        transition={{ delay: i * 0.15, duration: 0.6 }}
                                        whileHover={{ y: -6 }}
                                        className={`pointer-events-auto rounded-2xl bg-gradient-to-br ${island.color} p-6 shadow-xl`}
                                    >
                                        <p className="text-sm tracking-widest uppercase opacity-80">Chapter {i + 1}</p>
                                        <h3 className="mt-1 font-serif text-2xl font-bold">{island.title}</h3>
                                        <p className="mt-3 opacity-90">{island.text}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </section>

                        {/* How it works */}
                        <section className="px-6 py-14">
                            <div className="mx-auto grid max-w-5xl gap-8 text-center sm:grid-cols-3">
                                <div>
                                    <p className="font-serif text-3xl text-amber-300">1</p>
                                    <p className="mt-2 font-medium">Create an account</p>
                                    <p className="mt-1 text-sm text-slate-300">Your experiences are private to you.</p>
                                </div>
                                <div>
                                    <p className="font-serif text-3xl text-amber-300">2</p>
                                    <p className="mt-2 font-medium">Pin a place</p>
                                    <p className="mt-1 text-sm text-slate-300">Pick a region, province and city from PSGC data.</p>
                                </div>
                                <div>
                                    <p className="font-serif text-3xl text-amber-300">3</p>
                                    <p className="mt-2 font-medium">Watch your story grow</p>
                                    <p className="mt-1 text-sm text-slate-300">The Journey page counts your experiences per island group.</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>

                <footer className="px-6 py-6 text-center text-xs text-slate-500">
                    Place data from the Philippine Standard Geographic Code (PSGC) API.
                </footer>
            </div>
        </>
    );
}