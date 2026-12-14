import MemoryForm from '@/components/memory-form';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function Create() {
    return (
        <AppLayout breadcrumbs={[{ title: 'My Memories', href: '/memories' }, { title: 'New', href: '/memories/create' }]}>
            <Head title="Add Memory" />
            <MemoryForm />
        </AppLayout>
    );
}