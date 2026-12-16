import { Link } from '@inertiajs/react';

type Props = {
    region?: string;
    label?: string;
    className?: string;
};

export default function ExploreButton({ region, label = 'Explore traveler posts', className = '' }: Props) {
    const href = region ? `/feed?region=${region}` : '/feed';

    return (
        <Link
            href={href}
            className={`inline-block rounded-full bg-orange-500 px-6 py-2 font-medium text-white shadow-lg transition hover:bg-orange-400 active:scale-95 ${className}`}
        >
            {label}
        </Link>
    );
}