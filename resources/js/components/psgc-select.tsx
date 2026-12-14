import { useEffect, useState } from 'react';

type Item = { code: string; name: string };
type Key = 'region' | 'province' | 'city';
type Props = {
    value: { region?: string | null; province?: string | null; city?: string | null };
    onChange: (key: Key, code: string, name: string) => void;
};

function useList(url: string | null) {
    const [data, setData] = useState<Item[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        let cancelled = false;
        if (!url) {
            setData([]);
            return;
        }
        setLoading(true);
        setError(false);
        fetch(url, { headers: { Accept: 'application/json' }, credentials: 'same-origin' })
            .then((r) => (r.ok ? r.json() : Promise.reject()))
            .then((d) => !cancelled && setData(d))
            .catch(() => !cancelled && setError(true))
            .finally(() => !cancelled && setLoading(false));
        return () => {
            cancelled = true;
        };
    }, [url]);

    return { data, loading, error };
}

export default function PsgcSelect({ value, onChange }: Props) {
    const regions = useList('/psgc/regions');
    const provinces = useList(value.region ? `/psgc/regions/${value.region}/provinces` : null);

    // NCR has no provinces: load its cities directly from the region
    const noProvinces = !!value.region && !provinces.loading && !provinces.error && provinces.data.length === 0;
    const cities = useList(
        value.province
            ? `/psgc/provinces/${value.province}/cities`
            : noProvinces
              ? `/psgc/regions/${value.region}/cities`
              : null,
    );

    const field = (
        label: string,
        list: ReturnType<typeof useList>,
        key: Key,
        disabled = false,
        placeholder?: string,
    ) => (
        <div>
            <label className="mb-1 block text-sm font-medium capitalize">{label}</label>
            <select
                className="w-full rounded-md border bg-background p-2"
                value={value[key] ?? ''}
                disabled={disabled || list.loading}
                onChange={(e) => {
                    const item = list.data.find((i) => i.code === e.target.value);
                    onChange(key, e.target.value, item?.name ?? '');
                }}
            >
                <option value="">{list.loading ? 'Loading...' : (placeholder ?? `Select ${label}`)}</option>
                {list.data.map((i) => (
                    <option key={i.code} value={i.code}>
                        {i.name}
                    </option>
                ))}
            </select>
            {list.error && <p className="mt-1 text-sm text-red-500">Could not load {label} list.</p>}
        </div>
    );

    return (
        <div className="grid gap-3 sm:grid-cols-3">
            {field('region', regions, 'region')}
            {field('province', provinces, 'province', !value.region || noProvinces, noProvinces ? 'No provinces here' : undefined)}
            {field('city', cities, 'city', !value.province && !noProvinces)}
        </div>
    );
}