
import SpecularButton from '@/components/SpecularButton';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

type Region = { code: string; name: string; regionName: string };

type Section = {
    key: 'luzon' | 'visayas' | 'mindanao';
    title: string;
    subtitle: string;
    intro: string;
    experiences: number;
    regions: Region[];
};

const theme = {
    luzon: {
        bg: 'from-[#06418a] to-[#0A6CE1]',
        text: 'text-white',
        card: 'bg-white/15',
        shape: 'text-white',
        btn: '#ffffff',
    },
    visayas: {
        bg: 'from-[#c99a12] to-[#F3BF2F]',
        text: 'text-slate-900',
        card: 'bg-slate-900/10',
        shape: 'text-slate-900',
        btn: '#0f172a',
    },
    mindanao: {
        bg: 'from-[#8f0909] to-[#D90E0E]',
        text: 'text-white',
        card: 'bg-white/15',
        shape: 'text-white',
        btn: '#ffffff',
    },
};

const transitions: Record<string, { text: string; from: string; to: string }> = {
    luzon: {
        text: 'Leaving the north behind, we sail south across the Visayan Sea...',
        from: '#0A6CE1',
        to: '#c99a12',
    },
    visayas: {
        text: 'Past the last island, the horizon opens to the great southern land...',
        from: '#F3BF2F',
        to: '#8f0909',
    },
};

const islandViews: Record<Section['key'], string> = {
    luzon: '-55 0 245 365',
    visayas: '0 0 165 155',
    mindanao: '0 0 192 176',
};

function IslandShape({
    k,
    className = '',
}: {
    k: Section['key'];
    className?: string;
}) {
    return (
        <svg
            viewBox={islandViews[k]}
            aria-hidden="true"
            className={`pointer-events-none absolute fill-current ${className}`}
        >
            {k === 'luzon' && (
                <>
                    <path d="M31 8 L48 4 L72 13 L93 6 L104 52 L108 66 L100 94 L72 118 L74 158 L78 180 L86 188 L100 188 L116 176 L126 183 L130 184 L136 196 L168 194 L148 204 L155 210 L158 222 L172 245 L163 241 L151 232 L146 227 L130 208 L116 196 L114 216 L100 204 L92 197 L72 191 L56 204 L50 198 L32 194 L33 185 L44 170 L46 164 L44 154 L30 156 L28 170 L24 164 L18 156 L6 135 L4 118 L4 92 L22 106 L20 84 L23 45 L32 20 Z" />
                    <path d="M48 207 L64 212 L68 232 L64 256 L52 260 L44 244 L22 224 L32 212 Z" />
                    <ellipse cx="88" cy="212" rx="5" ry="5" />
                    <ellipse cx="86" cy="154" rx="6" ry="9" />
                    <ellipse cx="178" cy="192" rx="6" ry="10" />
                    <ellipse cx="22" cy="268" rx="9" ry="5" transform="rotate(-30 22 268)" />
                    <path d="M12 283 L6 297 L-4 312 L-9 320 L-18 334 L-29 345 L-40 352" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                    <ellipse cx="36" cy="300" rx="4" ry="3" />
                    <ellipse cx="-46" cy="358" rx="5" ry="3" />
                </>
            )}

            {k === 'visayas' && (
                <>
                    <path d="M4 36 L24 42 L38 46 L52 46 L55 56 L46 70 L36 80 L24 92 L8 96 L5 80 L6 62 Z" />
                    <path d="M60 72 L68 76 L62 90 L54 106 L52 126 L60 140 L56 150 L40 146 L28 130 L24 112 L34 98 L46 86 L48 78 Z" />
                    <path d="M88 58 L92 64 L88 80 L86 96 L78 116 L66 134 L62 132 L64 112 L72 92 L80 72 L84 62 Z" />
                    <ellipse cx="98" cy="120" rx="14" ry="9" />
                    <path d="M103 66 L112 56 L122 54 L128 50 L134 54 L132 64 L138 72 L136 84 L130 96 L128 112 L122 108 L120 92 L114 82 L108 76 L104 70 Z" />
                    <path d="M100 14 L114 10 L130 10 L146 18 L152 36 L158 56 L160 72 L148 70 L138 62 L130 58 L122 56 L116 44 L108 36 L102 26 Z" />
                    <path d="M60 4 L76 10 L84 20 L78 34 L70 42 L58 38 L52 26 L54 12 Z" />
                    <ellipse cx="106" cy="48" rx="3" ry="4" />
                    <ellipse cx="100" cy="86" rx="5" ry="3" />
                    <ellipse cx="76" cy="64" rx="4" ry="3" />
                    <ellipse cx="70" cy="144" rx="4" ry="3" />
                </>
            )}

            {k === 'mindanao' && (
                <>
                    <path d="M61 50 L78 68 L94 66 L110 56 L128 43 L144 36 L146 28 L144 6 L152 8 L172 30 L171 50 L178 68 L180 96 L186 106 L174 118 L172 142 L160 136 L150 116 L138 126 L148 140 L142 162 L142 170 L132 164 L128 152 L112 156 L106 160 L92 148 L86 134 L94 108 L96 102 L88 92 L76 86 L62 80 L46 88 L28 94 L14 106 L8 120 L4 104 L8 88 L10 72 L22 66 L36 62 L44 66 Z" />
                    <ellipse cx="114" cy="29" rx="3" ry="3" />
                    <ellipse cx="6" cy="134" rx="8" ry="5" />
                    <ellipse cx="154" cy="114" rx="4" ry="5" />
                </>
            )}
        </svg>
    );
}

function Star({
    className = '',
    delay = 0,
}: {
    className?: string;
    delay?: number;
}) {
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

function RegionCard({
    region,
    cardClass,
    btnColor,
}: {
    region: Region;
    cardClass: string;
    btnColor: string;
}) {
    const [open, setOpen] = useState(false);
    const [items, setItems] = useState<{ code: string; name: string }[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const toggle = async () => {
        const nextOpen = !open;
        setOpen(nextOpen);

        if (!nextOpen || items !== null || loading) return;

        setLoading(true);
        setError(false);

        try {
            let res = await fetch(`/psgc/regions/${region.code}/provinces`, {
                headers: { Accept: 'application/json' },
            });

            let list = res.ok ? await res.json() : null;

            if (!list) {
                throw new Error('Failed to load provinces');
            }

            if (list.length === 0) {
                res = await fetch(`/psgc/regions/${region.code}/cities`, {
                    headers: { Accept: 'application/json' },
                });

                if (!res.ok) {
                    throw new Error('Failed to load cities');
                }

                list = await res.json();
            }

            setItems(list);
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div className={`rounded-xl ${cardClass} p-4 text-left`}>
            <p className="text-sm opacity-80">{region.regionName}</p>
            <p className="text-lg font-semibold">{region.name}</p>

            <div className="relative mt-3 flex flex-col items-start gap-2">
                <SpecularButton
                    size="sm"
                    onClick={toggle}
                    textColor={btnColor}
                    lineColor={btnColor}
                    radius={10}
                    className="!px-3 !py-2 !text-xs"
                >
                    {open ? 'Hide places' : 'Explore'}
                </SpecularButton>

                <SpecularButton
                    size="sm"
                    onClick={() => router.visit(`/feed?region=${region.code}`)}
                    textColor={btnColor}
                    lineColor={btnColor}
                    radius={10}
                    className="!px-3 !py-2 !text-xs"
                >
                    See traveler posts
                </SpecularButton>
            </div>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="relative mt-3 max-h-40 space-y-1 overflow-y-auto text-sm"
                    >
                        {loading && <li>Loading...</li>}
                        {error && <li>Could not load places.</li>}

                        {items && items.length === 0 && !loading && (
                            <li>Nothing to show right now.</li>
                        )}

                        {items?.map((i) => (
                            <li key={i.code} className="relative pl-4">
                                <span
                                    aria-hidden="true"
                                    className="absolute top-2 left-0 h-1.5 w-1.5 rounded-full bg-current"
                                />
                                {i.name}
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function JourneyPage({
    sections,
}: {
    sections: Section[];
}) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Journey', href: '/journey' }]}>
            <Head title="Journey Across the Archipelago" />

            <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-teal-800 px-6 pt-20 pb-28 text-center text-white"
            >
                <motion.div
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 0.45 }}
                    transition={{ duration: 1.4 }}
                    className="pointer-events-none absolute top-6 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-300 to-orange-500 blur-sm sm:h-64 sm:w-64"
                />

                <Star className="top-6 left-[6%] h-8 w-8 sm:h-12 sm:w-12" delay={0.2} />
                <Star className="top-6 right-[6%] h-8 w-8 sm:h-12 sm:w-12" delay={0.5} />
                <Star className="bottom-14 left-1/2 h-8 w-8 -translate-x-1/2 sm:bottom-16 sm:h-12 sm:w-12" delay={0.8} />

                <div className="relative z-10">
                    <h1 className="font-serif text-4xl font-bold sm:text-5xl">
                        Journey Across the Archipelago
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">
                        7,641 islands, three great island groups and one story.
                        Travel from Luzon to the Visayas to Mindanao using
                        official Philippine Standard Geographic Code (PSGC) data,
                        and pin the places that matter to you.
                    </p>

                    <Link
                        href="/experiences/create"
                        className="mt-6 inline-block rounded-full bg-orange-500 px-6 py-2 font-medium text-white shadow-lg hover:bg-orange-400"
                    >
                        Pin a experience
                    </Link>
                </div>

                <svg
                    className="absolute bottom-0 left-0 block h-16 w-full"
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
                    <path
                        d="M0 130 C 360 100, 620 160, 960 130 S 1300 110, 1440 135 L1440 160 L0 160 Z"
                        fill="#0A6CE1"
                    />
                </svg>
            </motion.header>

            {sections.map((s) => {
                const t = theme[s.key];
                const tr = transitions[s.key];

                return (
                    <div key={s.key}>
                        <motion.section
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.6 }}
                            className={`relative overflow-hidden bg-gradient-to-br ${t.bg} ${t.text} px-6 py-14`}
                        >
                            <IslandShape
                                k={s.key}
                                className={`${t.shape} inset-0 h-full w-full opacity-[0.18]`}
                            />

                            <div className="relative z-10 mx-auto max-w-5xl">
                                <p className="text-sm tracking-widest uppercase opacity-80">
                                    {s.subtitle}
                                </p>

                                <h2 className="font-serif text-3xl font-bold">
                                    {s.title}
                                </h2>

                                <p className="mt-2 max-w-2xl opacity-90">
                                    {s.intro}
                                </p>

                                <p className="mt-2 text-sm opacity-80">
                                    {s.regions.length} regions · {s.experiences} of
                                    your experiences here
                                </p>

                                <div className="mt-6 grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                    {s.regions.map((r) => (
                                        <RegionCard
                                            key={r.code}
                                            region={r}
                                            cardClass={t.card}
                                            btnColor={t.btn}
                                        />
                                    ))}
                                </div>
                            </div>
                        </motion.section>

                        {tr && (
                            <div className="bg-slate-900">
                                <svg
                                    className="block h-10 w-full"
                                    viewBox="0 0 1440 60"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M0 0 H1440 V28 C1200 72 960 -8 720 28 S240 72 0 28 Z"
                                        fill={tr.from}
                                    />
                                </svg>

                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="px-6 py-6 text-center font-serif text-lg text-slate-200 italic"
                                >
                                    {tr.text}
                                </motion.p>

                                <svg
                                    className="block h-10 w-full"
                                    viewBox="0 0 1440 60"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M0 60 H1440 V32 C1200 -12 960 68 720 32 S240 -12 0 32 Z"
                                        fill={tr.to}
                                    />
                                </svg>
                            </div>
                        )}
                    </div>
                );
            })}

            <div className="bg-slate-900">
                <svg
                    className="block h-10 w-full"
                    viewBox="0 0 1440 60"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M0 0 H1440 V28 C1200 72 960 -8 720 28 S240 72 0 28 Z"
                        fill="#D90E0E"
                    />
                </svg>

                <div className="px-6 pt-10 pb-20 text-center">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="font-serif text-lg text-slate-200 italic sm:text-xl"
                    >
                        The journey is yours to continue...
                    </motion.p>

                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                        Every place you pin adds a new page to the story.
                    </p>

                    <Link
                        href="/experiences"
                        className="mt-6 inline-block rounded-full bg-orange-500 px-7 py-2.5 font-medium text-white shadow-lg hover:bg-orange-400"
                    >
                        View my experiences
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
