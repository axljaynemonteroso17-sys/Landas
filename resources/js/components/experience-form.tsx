import PsgcSelect from '@/components/psgc-select';
import Stepper, { Step } from '@/components/Stepper';
import { Link, useForm } from '@inertiajs/react';
import type React from 'react';
import { useState } from 'react';

export type ExperienceData = {
    id: number;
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

const GLOW = '#F3BF2F';
const glowStyle = {
    boxShadow: `0 0 0 1px ${GLOW}, 0 0 16px ${GLOW}99`,
} as React.CSSProperties;

const today = () => new Date().toISOString().slice(0, 10);

export default function ExperienceForm({ experience }: { experience?: ExperienceData }) {
    const form = useForm({
        title: experience?.title ?? '',
        note: experience?.note ?? '',
        visited_on: experience?.visited_on?.slice(0, 10) ?? '',
        region_code: experience?.region_code ?? '',
        region_name: experience?.region_name ?? '',
        province_code: experience?.province_code ?? '',
        province_name: experience?.province_name ?? '',
        city_code: experience?.city_code ?? '',
        city_name: experience?.city_name ?? '',
    });

    const [step, setStep] = useState(1);
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const errors: Record<string, string | undefined> = { ...form.errors, ...clientErrors };

    // Region -> province -> city: changing a level clears the ones below it
    const onPlace = (key: 'region' | 'province' | 'city', code: string, name: string) => {
        setClientErrors({});
        if (key === 'region') {
            form.setData((d) => ({
                ...d,
                region_code: code,
                region_name: name,
                province_code: '',
                province_name: '',
                city_code: '',
                city_name: '',
            }));
        } else if (key === 'province') {
            form.setData((d) => ({ ...d, province_code: code, province_name: name, city_code: '', city_name: '' }));
        } else {
            form.setData((d) => ({ ...d, city_code: code, city_name: name }));
        }
    };

    const validate = (s: number): Record<string, string> => {
        const e: Record<string, string> = {};
        if (s === 1) {
            if (!form.data.region_code) e.region_code = 'Please choose a region.';
            if (!form.data.city_code) e.city_code = 'Please choose a city.';
        }
        if (s === 2) {
            if (!form.data.title.trim()) e.title = 'Please give your experience a title.';
            if (form.data.visited_on && form.data.visited_on > today()) e.visited_on = 'The visit date cannot be in the future.';
        }
        return e;
    };

    // Runs when Continue is clicked: blocks the step change if this step is incomplete
    const guard = (e?: React.SyntheticEvent) => {
        const found = validate(step);
        setClientErrors(found);
        if (Object.keys(found).length > 0) {
            e?.preventDefault();
            e?.stopPropagation();
        }
    };

    const submit = () => {
        const options = {
            preserveScroll: true,
            onError: (errs: Record<string, string>) => {
                const keys = Object.keys(errs);
                if (keys.some((k) => k.startsWith('region') || k.startsWith('province') || k.startsWith('city'))) setStep(1);
                else setStep(2);
            },
        };
        if (experience) form.put(`/experiences/${experience.id}`, options);
        else form.post('/experiences', options);
    };

    const err = (key: string) => (errors[key] ? <p className="mt-1 text-sm text-red-400">{errors[key]}</p> : null);

    return (
        <div className="p-2 sm:p-4">
            <Stepper
                step={step}
                onStepChange={(next) => {
                    setClientErrors({});
                    setStep(next);
                }}
                onFinalStepCompleted={submit}
                linear
                theme="dark"
                frame={false}
                width="100%"
                accentColor="#3b82f6"
                nextButtonText="Continue"
                completeButtonText={experience ? 'Save changes' : 'Save experience'}
                nextButtonProps={{
                    onClick: guard,
                    disabled: form.processing,
                    style: glowStyle,
                    className: 'transition-shadow hover:shadow-[0_0_0_1px_#F3BF2F,0_0_26px_#F3BF2Fcc]',
                }}
                style={
                    {
                        '--stepper-tile': 'linear-gradient(180deg, #1d4f91 0%, #123768 100%)',
                        '--stepper-tile-edge': 'rgba(147, 197, 253, 0.45)',
                        '--stepper-well': 'rgba(4, 14, 34, 0.65)',
                        '--stepper-ink': '#ffffff',
                        '--stepper-muted': 'rgba(191, 219, 254, 0.7)',
                    } as React.CSSProperties
                }
            >
                {/* Step 1: Place */}
                <Step>
                    <h2 className="font-serif text-2xl font-bold">Where did you go?</h2>
                    <p className="mt-1 mb-4 text-sm opacity-80">Pick the region, province and city from the official PSGC list.</p>
                    <PsgcSelect
                        value={{ region: form.data.region_code, province: form.data.province_code, city: form.data.city_code }}
                        onChange={onPlace}
                    />
                    {err('region_code')}
                    {err('city_code')}
                </Step>

                {/* Step 2: Story */}
                <Step>
                    <h2 className="font-serif text-2xl font-bold">Tell the story</h2>
                    <div className="mt-4 space-y-4">
                        <div>
                            <label htmlFor="title" className="mb-1 block text-sm font-medium">
                                Title
                            </label>
                            <input
                                id="title"
                                type="text"
                                value={form.data.title}
                                onChange={(e) => form.setData('title', e.target.value)}
                                placeholder="Sunrise at Siargao"
                                className="w-full rounded-md border p-2"
                            />
                            {err('title')}
                        </div>
                        <div>
                            <label htmlFor="visited_on" className="mb-1 block text-sm font-medium">
                                Date visited
                            </label>
                            <input
                                id="visited_on"
                                type="date"
                                max={today()}
                                value={form.data.visited_on}
                                onChange={(e) => form.setData('visited_on', e.target.value)}
                                className="w-full rounded-md border p-2"
                            />
                            {err('visited_on')}
                        </div>
                        <div>
                            <label htmlFor="note" className="mb-1 block text-sm font-medium">
                                Note
                            </label>
                            <textarea
                                id="note"
                                rows={4}
                                value={form.data.note}
                                onChange={(e) => form.setData('note', e.target.value)}
                                placeholder="What do you want to share or remember?"
                                className="w-full rounded-md border p-2"
                            />
                            {err('note')}
                        </div>
                    </div>
                </Step>

                {/* Step 3: Review */}
                <Step>
                    <h2 className="font-serif text-2xl font-bold">Review</h2>
                    <p className="mt-1 mb-4 text-sm opacity-80">Check everything, then save.</p>
                    <dl className="space-y-2 text-sm">
                        <div>
                            <dt className="opacity-70">Place</dt>
                            <dd className="font-medium">
                                {[form.data.city_name, form.data.province_name, form.data.region_name].filter(Boolean).join(', ') || '—'}
                            </dd>
                        </div>
                        <div>
                            <dt className="opacity-70">Title</dt>
                            <dd className="font-medium">{form.data.title || '—'}</dd>
                        </div>
                        <div>
                            <dt className="opacity-70">Date visited</dt>
                            <dd className="font-medium">{form.data.visited_on || '—'}</dd>
                        </div>
                        <div>
                            <dt className="opacity-70">Note</dt>
                            <dd className="font-medium whitespace-pre-line">{form.data.note || '—'}</dd>
                        </div>
                    </dl>
                    {Object.keys(form.errors).length > 0 && (
                        <p className="mt-3 text-sm text-red-400">Some details were rejected. Go back and fix the highlighted fields.</p>
                    )}
                </Step>
            </Stepper>

            <div className="mt-3 flex justify-center">
                <Link
                    href="/experiences"
                    style={glowStyle}
                    className="rounded-xl bg-[#1d4f91] px-6 py-2.5 font-semibold text-white transition-all hover:bg-[#2563b8] hover:shadow-[0_0_0_1px_#F3BF2F,0_0_26px_#F3BF2Fcc] active:scale-95"
                >
                    Cancel
                </Link>
            </div>
        </div>
    );
}