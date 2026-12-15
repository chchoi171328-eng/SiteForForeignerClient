'use client';

import React from 'react';
import Link from 'next/link';
import { HOME_PRACTICE_AREAS } from '../content/practiceAreas';
import { Icons } from './Icons';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

/**
 * Practice-area card grid for the /practice-areas index.
 *
 * This is the grid the index page has always used; it was restored to its own
 * component when the home page switched to the situation-based navigation, so
 * the two pages can differ. Card copy comes from content/practiceAreas.ts —
 * do not duplicate descriptions here.
 */
const PracticeAreaCards: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation(0.2);

    return (
        <section
            id="practice"
            ref={ref as React.RefObject<HTMLElement>}
            className={`py-20 md:py-32 bg-slate-50 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
        >
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <p className="text-gold-600 font-bold uppercase tracking-widest mb-2">Our Practice Areas</p>
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-navy-900">Legal Services for Foreigners in Korea</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {HOME_PRACTICE_AREAS.map((area) => {
                        const IconComponent = Icons[area.icon] || Icons.Scale;
                        return (
                            <Link
                                key={area.slug}
                                href={`/practice-areas/${area.slug}`}
                                className="bg-white p-8 rounded-lg shadow-sm hover:shadow-2xl transition-all duration-300 border-t-4 border-transparent hover:border-gold-400 group hover:-translate-y-2 block"
                            >
                                <div className="mb-6 p-4 bg-navy-50 rounded-full w-16 h-16 flex items-center justify-center group-hover:bg-navy-900 transition-colors" aria-hidden="true">
                                    <IconComponent className="w-8 h-8 text-navy-900 group-hover:text-gold-400 transition-colors" />
                                </div>
                                <h2 className="text-xl font-bold text-navy-900 mb-3">{area.title}</h2>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    {area.cardDescription}
                                </p>
                                <span className="text-gold-600 font-bold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                                    Learn more
                                    <Icons.ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </span>
                            </Link>
                        );
                    })}
                </div>
                <nav aria-label="More legal help" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-navy-900 font-bold underline underline-offset-4">
                    <Link href="/practice-areas/korean-police-investigation">Called in for police questioning?</Link>
                    <Link href="/lawyer-for-foreigners-korea">Working with a Korean lawyer in English</Link>
                </nav>
            </div>
        </section>
    );
};

export default PracticeAreaCards;
