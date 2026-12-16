import BorderGlow from '@/components/BorderGlow';
import type { ReactNode } from 'react';

export function ExperienceFormShell({ children }: { children: ReactNode }) {
    return (
        <div className="bg-[#050d1c] px-4 py-10">
            <div className="dark mx-auto max-w-3xl">
                <BorderGlow
                    className="text-white"
                    backgroundColor="#0a2247"
                    glowColor="45 100 60"
                    colors={['#F3BF2F', '#FCD34D', '#F59E0B']}
                    borderRadius={16}
                    glowRadius={36}
                    glowIntensity={1.3}
                    fillOpacity={0.5}
                >
                    <div
                        className={[
                            'p-2 sm:p-4',
                            '[&_label]:text-blue-50',
                            '[&_input]:border-blue-300/25 [&_input]:bg-[#061633]/80 [&_input]:text-white [&_input]:[color-scheme:dark]',
                            '[&_textarea]:border-blue-300/25 [&_textarea]:bg-[#061633]/80 [&_textarea]:text-white',
                            '[&_input::placeholder]:text-blue-200/60 [&_textarea::placeholder]:text-blue-200/60',
                            '[&_input]:focus:border-blue-300 [&_textarea]:focus:border-blue-300',
                        ].join(' ')}
                    >
                        {children}
                    </div>
                </BorderGlow>
            </div>
        </div>
    );
}