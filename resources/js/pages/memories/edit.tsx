import MemoryForm, { MemoryData } from '@/components/memory-form';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function Edit({ memory }: { memory: MemoryData }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'My Memories', href: '/memories' }, { title: 'Edit', href: '#' }]}>
            <Head title="Edit Memory" />
            <MemoryForm memory={memory} />
        </AppLayout>
    );
}