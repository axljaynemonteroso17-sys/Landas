import GlideSelect from '@/components/GlideSelect';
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

export default function PsgcSelect({ value = {}, onChange = () => {} }: Partial<Props>) {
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

    const field = (label: string, list: ReturnType<typeof useList>, key: Key, disabled = false, placeholder?: string) => (
        <div>
            <label className="mb-1 block text-sm font-medium capitalize">{label}</label>
            <GlideSelect
                className="block w-full [&>button]:w-full [&>button]:justify-between"
                options={list.data.map((i) => ({ value: i.code, label: i.name }))}
                value={value[key] ?? ''}
                placeholder={list.loading ? 'Loading...' : (placeholder ?? `Select ${label}`)}
                disabled={disabled || list.loading}
                ariaLabel={label}
                size="lg"
                radius={12}
                menuWidth={260}
                accentColor="#93c5fd"
                surfaceColor="#061633"
                highlightColor="#163d78"
                textColor="#ffffff"
                onChange={(code, option) => onChange(key, code, String(option.label))}
            />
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