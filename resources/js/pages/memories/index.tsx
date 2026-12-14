import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';

type Memory = {
    id: number;
    title: string;
    note: string | null;
    visited_on: string | null;
    location: string;
    location_changed: boolean;
};
type PageLink = { url: string | null; label: string; active: boolean };
type Props = { memories: { data: Memory[]; links: PageLink[] } };

export default function Index({ memories }: Props) {
    const remove = (id: number) => {
        if (confirm('Delete this memory?')) router.delete(`/memories/${id}`, { preserveScroll: true });
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'My Memories', href: '/memories' }]}>
            <Head title="My Memories" />
            <div className="mx-auto w-full max-w-4xl space-y-5 p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">My Memories</h1>
                    <Link href="/memories/create" className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
                        + Add memory
                    </Link>
                </div>

                {memories.data.length === 0 && (
                    <p className="rounded-md border p-6 text-center text-muted-foreground">
                        No memories yet. Add your first place on the journey.
                    </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                    {memories.data.map((m) => (
                        <div key={m.id} className="space-y-2 rounded-lg border p-4">
                            <h2 className="text-lg font-medium">{m.title}</h2>
                            <p className="text-sm text-muted-foreground">
                                {m.location}
                                {m.visited_on && ` · ${m.visited_on}`}
                            </p>
                            {m.location_changed && (
                                <p className="rounded bg-amber-100 px-2 py-1 text-xs text-amber-800">
                                    This place may have been renamed or removed in PSGC. Please edit and re-select it.
                                </p>
                            )}
                            {m.note && <p className="text-sm">{m.note}</p>}
                            <div className="flex gap-3 pt-2 text-sm">
                                <Link href={`/memories/${m.id}/edit`} className="underline">
                                    Edit
                                </Link>
                                <button onClick={() => remove(m.id)} className="text-red-500 underline">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap gap-2">
                    {memories.links.map((l, i) =>
                        l.url ? (
                            <Link
                                key={i}
                                href={l.url}
                                preserveScroll
                                className={`rounded border px-3 py-1 text-sm ${l.active ? 'bg-primary text-primary-foreground' : ''}`}
                                dangerouslySetInnerHTML={{ __html: l.label }}
                            />
                        ) : (
                            <span key={i} className="px-3 py-1 text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: l.label }} />
                        ),
                    )}
                </div>
            </div>
        </AppLayout>
    );
}