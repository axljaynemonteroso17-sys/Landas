import SpecularButton from '@/components/SpecularButton';
import BorderGlow from '@/components/BorderGlow';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import experiences from '@/routes/experiences';

type Experience = {
    id: number;
    title: string;
    note: string | null;
    visited_on: string | null;
    location: string;
    location_changed: boolean;
};

type PageLink = { url: string | null; label: string; active: boolean };
type Props = { experiences: { data: Experience[]; links: PageLink[] } };

type Island = 'luzon' | 'visayas' | 'mindanao';

const accent: Record<
    Island,
    {
        bg: string;
        text: string;
        glowColor: string;
        colors: string[];
        btnColor: string;
        chip: string;
        label: string;
    }
> = {
    luzon: {
        bg: '#0A6CE1',
        text: 'text-white',
        glowColor: '210 90 75',
        colors: ['#38bdf8', '#60a5fa', '#ffffff'],
        btnColor: '#ffffff',
        chip: 'bg-white/15',
        label: 'Luzon',
    },
    visayas: {
        bg: '#F3BF2F',
        text: 'text-slate-900',
        glowColor: '35 90 35',
        colors: ['#b45309', '#f59e0b', '#7c2d12'],
        btnColor: '#0f172a',
        chip: 'bg-slate-900/10',
        label: 'Visayas',
    },
    mindanao: {
        bg: '#D90E0E',
        text: 'text-white',
        glowColor: '0 90 75',
        colors: ['#fb7185', '#f87171', '#fda4af'],
        btnColor: '#ffffff',
        chip: 'bg-white/15',
        label: 'Mindanao',
    },
};

const visayasRegions = ['visayas'];
const mindanaoRegions = [
    'zamboanga',
    'mindanao',
    'davao',
    'soccsksargen',
    'caraga',
    'bangsamoro',
    'barmm',
];

function islandOf(location: string): Island {
    const l = location.toLowerCase();

    if (mindanaoRegions.some((r) => l.includes(r))) return 'mindanao';
    if (visayasRegions.some((r) => l.includes(r))) return 'visayas';

    return 'luzon';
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

export default function Index({ experiences }: Props) {
    const [confirmId, setConfirmId] = useState<number | null>(null);

    const remove = (id: number) => {
        router.delete(`/experiences/${id}`, {
            preserveScroll: true,
            onFinish: () => setConfirmId(null),
        });
    };

    const goCreate = () => router.visit('/experiences/create');

    return (
        <AppLayout breadcrumbs={[{ title: 'My Experiences', href: '/experiences' }]}>
            <Head title="My Experiences" />

            <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-teal-800 px-6 pt-16 pb-24 text-center text-white"
            >
                <motion.div
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 0.45 }}
                    transition={{ duration: 1.4 }}
                    className="pointer-events-none absolute top-4 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-300 to-orange-500 blur-sm sm:h-56 sm:w-56"
                />

                <Star className="top-6 left-[6%] h-8 w-8 sm:h-12 sm:w-12" delay={0.2} />
                <Star className="top-6 right-[6%] h-8 w-8 sm:h-12 sm:w-12" delay={0.5} />
                <Star className="bottom-12 left-1/2 h-8 w-8 -translate-x-1/2 sm:bottom-14 sm:h-12 sm:w-12" delay={0.8} />

                <div className="relative z-10">
                    <h1 className="font-serif text-4xl font-bold sm:text-5xl">
                        My Experiences
                    </h1>

                    <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">
                        Every place you have pinned along the archipelago, from Luzon to Mindanao.
                    </p>

                    <Link
                        href="/experiences/create"
                        className="inline-block rounded-full bg-orange-500 px-6 py-2 font-medium text-white shadow-lg hover:bg-orange-400"
                    >
                        + Add experience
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
                        fill="#0f172a"
                    />
                </svg>
            </motion.header>

            <div className="bg-slate-900 px-6 py-10 text-white">
                <div className="mx-auto w-full max-w-5xl space-y-8">
                    {experiences.data.length === 0 && (
                        <div className="rounded-xl border border-white/15 bg-white/5 p-10 text-center">
                            <p className="font-serif text-xl">
                                No experiences yet.
                            </p>

                            <p className="mt-2 text-slate-300">
                                Pick a region, province and city to pin your first place.
                            </p>

                            <div className="mt-5 flex justify-center">
                                <SpecularButton
                                    size="sm"
                                    radius={10}
                                    onClick={goCreate}
                                    className="!px-3 !py-2 !text-xs"
                                >
                                    Pin your first place
                                </SpecularButton>
                            </div>
                        </div>
                    )}

                    <div className="grid items-start gap-4 sm:grid-cols-2">
                        {experiences.data.map((e, i) => {
                            const a = accent[islandOf(e.location)];

                            return (
                                <motion.div
                                    key={e.id}
                                    initial={{ opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: i * 0.06,
                                        duration: 0.45,
                                    }}
                                >
                                    <BorderGlow
                                        className={`${a.text} text-left`}
                                        backgroundColor={a.bg}
                                        glowColor={a.glowColor}
                                        colors={a.colors}
                                        borderRadius={16}
                                        glowRadius={30}
                                        fillOpacity={0.4}
                                    >
                                        <div className="p-5">
                                            <span
                                                className={`inline-block rounded-full px-3 py-0.5 text-xs font-medium ${a.chip}`}
                                            >
                                                {a.label}
                                            </span>

                                            <h2 className="mt-3 font-serif text-xl font-semibold">
                                                {e.title}
                                            </h2>

                                            <p className="mt-1 text-sm opacity-85">
                                                {e.location}
                                                {e.visited_on && ` · ${e.visited_on}`}
                                            </p>

                                            {e.location_changed && (
                                                <p className="mt-3 rounded bg-amber-100 px-2 py-1 text-xs text-amber-900">
                                                    This place may have been renamed or removed in PSGC. Please edit and re-select it.
                                                </p>
                                            )}

                                            {e.note && (
                                                <p className="mt-3 text-sm opacity-95">
                                                    {e.note}
                                                </p>
                                            )}

                                            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                                                {confirmId === e.id ? (
                                                    <>
                                                        <span className="mr-1 text-xs">
                                                            Delete this experience?
                                                        </span>

                                                        <SpecularButton
                                                            size="sm"
                                                            radius={10}
                                                            onClick={() => remove(e.id)}
                                                            textColor={a.btnColor}
                                                            lineColor={a.btnColor}
                                                            className="!px-3 !py-2 !text-xs"
                                                        >
                                                            Yes, delete
                                                        </SpecularButton>

                                                        <SpecularButton
                                                            size="sm"
                                                            radius={10}
                                                            onClick={() => setConfirmId(null)}
                                                            textColor={a.btnColor}
                                                            lineColor={a.btnColor}
                                                            className="!px-3 !py-2 !text-xs"
                                                        >
                                                            Keep it
                                                        </SpecularButton>
                                                    </>
                                                ) : (
                                                    <>
                                                        <SpecularButton
                                                            size="sm"
                                                            radius={10}
                                                            onClick={() =>
                                                                router.visit(`/experiences/${e.id}/edit`)
                                                            }
                                                            textColor={a.btnColor}
                                                            lineColor={a.btnColor}
                                                            className="!px-3 !py-2 !text-xs"
                                                        >
                                                            Edit
                                                        </SpecularButton>

                                                        <SpecularButton
                                                            size="sm"
                                                            radius={10}
                                                            onClick={() => setConfirmId(e.id)}
                                                            textColor={a.btnColor}
                                                            lineColor={a.btnColor}
                                                            className="!px-3 !py-2 !text-xs"
                                                        >
                                                            Delete
                                                        </SpecularButton>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </BorderGlow>
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="flex flex-wrap justify-center gap-2">
                        {experiences.links.map((l, i) =>
                            l.url ? (
                                <Link
                                    key={i}
                                    href={l.url}
                                    preserveScroll
                                    className={`rounded-lg border px-3 py-1 text-sm ${
                                        l.active
                                            ? 'border-orange-500 bg-orange-500 text-white'
                                            : 'border-white/20 text-slate-200 hover:bg-white/10'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: l.label }}
                                />
                            ) : (
                                <span
                                    key={i}
                                    className="px-3 py-1 text-sm text-slate-500"
                                    dangerouslySetInnerHTML={{ __html: l.label }}
                                />
                            ),
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
