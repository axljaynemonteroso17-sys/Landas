
import BorderGlow from '@/components/BorderGlow';
import PulseHeart from '@/components/PulseHeart';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { motion } from 'framer-motion';

type Post = {
    id: number;
    title: string;
    note: string | null;
    visited_on: string | null;
    location: string;
    author: string;
    likes: number;
    liked: boolean;
};

type PageLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type Props = {
    posts: { data: Post[]; links: PageLink[] };
    region: string | null;
};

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
            animate={{
                opacity: [0.35, 0.45, 0.35],
                scale: 1,
                rotate: 0,
            }}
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

export default function Feed({ posts, region }: Props) {
    const toggleLike = (id: number) =>
        router.post(`/experiences/${id}/like`, {}, { preserveScroll: true });

    return (
        <AppLayout breadcrumbs={[{ title: 'Explore', href: '/feed' }]}>
            <Head title="Explore the Philippines" />

            {/* HERO SECTION - MATCHING MY EXPERIENCES SIZE */}
            <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-teal-800 px-6 pt-16 pb-20 text-center text-white"
            >
                {/* Animated golden glow */}
                <motion.div
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 0.45 }}
                    transition={{ duration: 1.4 }}
                    className="pointer-events-none absolute top-4 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-300 to-orange-500 blur-sm sm:h-64 sm:w-64"
                />

                {/* Animated decorative stars */}
                <Star
                    className="top-6 left-[6%] h-8 w-8 sm:h-12 sm:w-12"
                    delay={0.2}
                />

                <Star
                    className="top-6 right-[6%] h-8 w-8 sm:h-12 sm:w-12"
                    delay={0.5}
                />

               <Star
                    className="bottom-4 left-1/2 h-8 w-8 -translate-x-1/2 sm:bottom-6 sm:h-12 sm:w-12"
                    delay={0.8}
                />

                {/* Explore content */}
                <div className="relative z-10 mx-auto max-w-5xl">
                    <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl md:text-5xl">
                        Explore Through Travelers
                    </h1>

                    <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
                        Real experiences from tourists across the archipelago.
                        Like the places that inspire you, then go see them yourself.
                    </p>

                    {/* Original button - unchanged */}
                    <Link
                        href="/experiences/create"
                        className="mt-5 inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-950/30 transition hover:bg-orange-400 active:scale-95"
                    >
                        Share your experience from this region
                    </Link>
                </div>

                {/* Original waves */}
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

            {/* POSTS SECTION */}
            <div className="bg-slate-950 px-4 py-10 text-white">
                <div className="mx-auto max-w-6xl">

                    {region && (
                        <p className="mb-4 text-sm text-slate-300">
                            Showing one region only.{' '}
                            <Link
                                href="/feed"
                                className="text-orange-400 underline"
                            >
                                Show all regions
                            </Link>
                        </p>
                    )}

                    {posts.data.length === 0 && (
                        <p className="rounded-xl border border-white/10 p-8 text-center text-slate-300">
                            No experiences shared here yet. Be the first to share one.
                        </p>
                    )}

                    <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {posts.data.map((p, i) => (
                            <motion.div
                                key={p.id}
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <BorderGlow
                                    className="text-white"
                                    backgroundColor="#0b2247"
                                    glowColor="45 100 60"
                                    colors={['#F3BF2F', '#FCD34D', '#F59E0B']}
                                    borderRadius={16}
                                    glowRadius={30}
                                    glowIntensity={1.2}
                                    fillOpacity={0.45}
                                >
                                    <article className="p-5">
                                        <p className="text-xs tracking-widest text-amber-300 uppercase">
                                            {p.location}
                                        </p>

                                        <h2 className="mt-1 font-serif text-xl font-bold">
                                            {p.title}
                                        </h2>

                                        {p.note && (
                                            <p className="mt-2 text-sm text-slate-300">
                                                {p.note}
                                            </p>
                                        )}

                                        <p className="mt-3 text-xs text-slate-400">
                                            Shared by {p.author}
                                            {p.visited_on && ` · visited ${p.visited_on}`}
                                        </p>

                                        <div className="mt-4">
                                            <PulseHeart
                                                liked={p.liked}
                                                count={p.likes}
                                                onChange={() => toggleLike(p.id)}
                                                size={40}
                                                likedColor="#ff4d6d"
                                                idleColor="#93c5fd"
                                                pillColor="#061633"
                                                textColor="#ffffff"
                                                label="Like"
                                            />
                                        </div>
                                    </article>
                                </BorderGlow>
                            </motion.div>
                        ))}
                    </div>

                    {/* PAGINATION */}
                    <div className="mt-8 flex flex-wrap justify-center gap-2">
                        {posts.links.map((l, i) =>
                            l.url ? (
                                <Link
                                    key={i}
                                    href={l.url}
                                    preserveScroll
                                    className={`rounded-lg border border-white/20 px-3 py-1.5 text-sm transition ${
                                        l.active
                                            ? 'bg-orange-500 text-white'
                                            : 'text-slate-200 hover:bg-white/10'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: l.label }}
                                />
                            ) : (
                                <span
                                    key={i}
                                    className="px-3 py-1.5 text-sm text-slate-500"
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
