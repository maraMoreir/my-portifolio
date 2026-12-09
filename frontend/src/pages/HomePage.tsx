import React, { lazy, Suspense } from 'react';
import { Hero } from '../features/about/Hero';
import { Technologies } from '../features/about/Technologies';
import { Engineering } from '../features/about/Engineering';
import { Fiscal } from '../features/about/Fiscal';
import { Projects } from '../features/projects/Projects';
import { News } from '../features/news/News';
import { Reveal } from '../shared/animations/Reveal';

// The Radar (API calls, filters, pages) is its own file, loaded right after the
// rest of the page instead of being part of the first download.
const TaxReformRadar = lazy(() =>
  import('../features/radar/TaxReformRadar').then((module) => ({ default: module.TaxReformRadar })),
);

/** Route "/": the landing page, with the sections in the order of Silmara's page map. */
export const HomePage: React.FC = () => (
  <>
    <Hero />
    <Reveal nebula="left"><Suspense fallback={null}><TaxReformRadar /></Suspense></Reveal>
    <Reveal nebula="right"><News /></Reveal>
    <Reveal nebula="left"><Technologies /></Reveal>
    <Reveal nebula="right"><Fiscal /></Reveal>
    <Reveal nebula="left"><Engineering /></Reveal>
    <Reveal nebula="right"><Projects /></Reveal>
  </>
);
