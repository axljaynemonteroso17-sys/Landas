import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useState } from 'react';

type Region = { code: string; name: string; regionName: string };
type Section = {
    key: 'luzon' | 'visayas' | 'mindanao';
    title: string;
    subtitle: string;
    intro: string;
    memories: number;
    regions: Region[];
};

const theme = {
    luzon: 'from-sky-900 to-sky-600',
    visayas: 'from-emerald-900 to-emerald-600',
    mindanao: 'from-amber-800 to-orange-600',
};

const transitions: Record<string, string> = {
    luzon: 'Leaving the north behind, we sail south across the Visayan Sea...',
    visayas: 'Past the last island, the horizon opens to the great southern land...',
};

// Lazy loading: provinces are fetched only when a region is opened
function RegionCard({ region }: { region: Region }) {
    const [open, setOpen] = useState(false);
    const [items, setItems] = useState<{ code: string; name: string }[] | null>(null);
    const [loading, setLoading] = useState(false);

    const toggle = async () => {
        setOpen(!open);
        if (items || open) return;
        setLoading(true);
        try {
            let res = await fetch(`/psgc/regions/${region.code}/provinces`, { headers: { Accept: 'application/json' } });
            let list = res.ok ? await res.json() : [];
            if (list.length === 0) {
                res = await fetch(`/psgc/regions/${region.code}/cities`, { headers: { Accept: 'application/json' } });
                list = res.ok ? await res.json() : [];
            }
            setItems(list);
        } catch {
            setItems([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div whileHover={{ scale: 1.03 }} className="rounded-xl bg-white/15 p-4 text-left backdrop-blur">
            <button onClick={toggle} className="w-full text-left">
                <p className="text-sm opacity-80">{region.regionName}</p>
                <p className="text-lg font-semibold">{region.name}</p>
                <p className="mt-1 text-xs underline">{open ? 'Hide places' : 'Explore'}</p>
            </button>
            {open && (
                <ul className="mt-3 max-h-40 space-y-1 overflow-y-auto text-sm">
                    {loading && <li>Loading...</li>}
                    {items && items.length === 0 && !loading && <li>Nothing to show right now.</li>}
                    {items?.map((i) => (
                        <li key={i.code}>• {i.name}</li>
                    ))}
                </ul>
            )}
        </motion.div>
    );
}

export default function JourneyPage({ sections }: { sections: Section[] }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Journey', href: '/journey' }]}>
            <Head title="Journey Across the Archipelago" />

            <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-b from-slate-900 to-slate-700 px-6 py-20 text-center text-white"
            >
                <h1 className="font-serif text-4xl font-bold sm:text-5xl">Journey Across the Archipelago</h1>
                <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">
                    Over 7,000 islands, three great island groups and one story. Travel from Luzon to the Visayas to Mindanao using
                    official Philippine Standard Geographic Code (PSGC) data, and pin the places that matter to you.
                </p>
                <Link href="/memories/create" className="mt-6 inline-block rounded-full bg-white px-6 py-2 font-medium text-slate-900">
                    Pin a memory
                </Link>
            </motion.header>

            {sections.map((s) => (
                <div key={s.key}>
                    <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6 }}
                        className={`bg-gradient-to-br ${theme[s.key]} px-6 py-14 text-white`}
                    >
                        <div className="mx-auto max-w-5xl">
                            <p className="text-sm uppercase tracking-widest opacity-80">{s.subtitle}</p>
                            <h2 className="font-serif text-3xl font-bold">{s.title}</h2>
                            <p className="mt-2 max-w-2xl opacity-90">{s.intro}</p>
                            <p className="mt-2 text-sm opacity-80">
                                {s.regions.length} regions · {s.memories} of your memories here
                            </p>
                            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                {s.regions.map((r) => (
                                    <RegionCard key={r.code} region={r} />
                                ))}
                            </div>
                        </div>
                    </motion.section>

                    {transitions[s.key] && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="bg-slate-900 px-6 py-8 text-center font-serif text-lg italic text-slate-200"
                        >
                            {transitions[s.key]}
                        </motion.p>
                    )}
                </div>
            ))}

            <div className="p-10 text-center">
                <p className="mb-3 text-lg">The journey is yours to continue.</p>
                <Link href="/memories" className="rounded-md bg-primary px-5 py-2 text-primary-foreground">
                    View my memories
                </Link>
            </div>
        </AppLayout>
    );
}