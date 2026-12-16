import ExperienceForm, { type ExperienceData } from '@/components/experience-form';
import { ExperienceFormShell } from '@/components/experience-frame';
import ExperienceHero from '@/components/experience-hero';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function Edit({ experience }: { experience: ExperienceData }) {
    return (
        <AppLayout
            breadcrumbs={[
                { title: 'My Experiences', href: '/experiences' },
                { title: 'Edit', href: `/experiences/${experience.id}/edit` },
            ]}
        >
            <Head title="Edit Experience" />

            <ExperienceHero title="Edit your Experience" subtitle="Update the place, the date or your story." />

            <ExperienceFormShell>
                <ExperienceForm experience={experience} />
            </ExperienceFormShell>
        </AppLayout>
    );
}