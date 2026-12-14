import PsgcSelect from '@/components/psgc-select';
import { Link, useForm } from '@inertiajs/react';

export type MemoryData = {
    id?: number;
    title: string;
    note: string | null;
    visited_on: string | null;
    region_code: string | null;
    region_name: string | null;
    province_code: string | null;
    province_name: string | null;
    city_code: string | null;
    city_name: string | null;
};

export default function MemoryForm({ memory }: { memory?: MemoryData }) {
    const { data, setData, post, put, processing, errors } = useForm({
        title: memory?.title ?? '',
        note: memory?.note ?? '',
        visited_on: memory?.visited_on ?? '',
        region_code: memory?.region_code ?? '',
        region_name: memory?.region_name ?? '',
        province_code: memory?.province_code ?? '',
        province_name: memory?.province_name ?? '',
        city_code: memory?.city_code ?? '',
        city_name: memory?.city_name ?? '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (memory?.id) put(`/memories/${memory.id}`);
        else post('/memories');
    };

    const err = (msg?: string) => (msg ? <p className="mt-1 text-sm text-red-500">{msg}</p> : null);

    return (
        <form onSubmit={submit} className="mx-auto w-full max-w-2xl space-y-5 p-4">
            <div>
                <label className="mb-1 block text-sm font-medium">Title</label>
                <input
                    className="w-full rounded-md border bg-background p-2"
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                    placeholder="e.g. Sunrise at Lake Mainit"
                />
                {err(errors.title)}
            </div>

            <PsgcSelect
                value={{ region: data.region_code, province: data.province_code, city: data.city_code }}
                onChange={(key, code, name) => {
                    if (key === 'region')
                        setData({ ...data, region_code: code, region_name: name, province_code: '', province_name: '', city_code: '', city_name: '' });
                    if (key === 'province') setData({ ...data, province_code: code, province_name: name, city_code: '', city_name: '' });
                    if (key === 'city') setData({ ...data, city_code: code, city_name: name });
                }}
            />
            {err(errors.region_code || errors.city_code)}

            <div>
                <label className="mb-1 block text-sm font-medium">Date visited</label>
                <input
                    type="date"
                    className="w-full rounded-md border bg-background p-2"
                    value={data.visited_on ?? ''}
                    onChange={(e) => setData('visited_on', e.target.value)}
                />
                {err(errors.visited_on)}
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">Your note</label>
                <textarea
                    rows={5}
                    className="w-full rounded-md border bg-background p-2"
                    value={data.note ?? ''}
                    onChange={(e) => setData('note', e.target.value)}
                    placeholder="What made this place memorable?"
                />
                {err(errors.note)}
            </div>

            <div className="flex gap-3">
                <button disabled={processing} className="rounded-md bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50">
                    {memory?.id ? 'Save changes' : 'Add memory'}
                </button>
                <Link href="/memories" className="rounded-md border px-4 py-2">
                    Cancel
                </Link>
            </div>
        </form>
    );
}