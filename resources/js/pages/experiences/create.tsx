import ExperienceForm from '@/components/experience-form';
import { ExperienceFormShell } from '@/components/experience-frame';
import ExperienceHero from '@/components/experience-hero';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function Create() {
    return (
        <AppLayout
            breadcrumbs={[
                { title: 'My Experiences', href: '/experiences' },
                { title: 'New', href: '/experiences/create' },
            ]}
        >
            <Head title="Save and Share an Experience" />

            <ExperienceHero
                title="Save and Share an Experience"
                subtitle="Choose the place, add the date and write down what you want to save or remember."
            />

            <ExperienceFormShell>
                <ExperienceForm />
            </ExperienceFormShell>
        </AppLayout>
    );
}