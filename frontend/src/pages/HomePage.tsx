import React, { lazy, Suspense } from 'react';
import { Hero } from '../features/about/Hero';
import { About } from '../features/about/About';
import { Technologies } from '../features/about/Technologies';
import { Engineering } from '../features/about/Engineering';
import { Fiscal } from '../features/about/Fiscal';
import { Projects } from '../features/projects/Projects';
import { News } from '../features/news/News';
import { Reveal } from '../shared/animations/Reveal';
import { SectionDivider } from '../shared/components/SectionDivider';

const TaxReformRadar = lazy(() =>
  import('../features/radar/TaxReformRadar').then((module) => ({ default: module.TaxReformRadar })),
);

export const HomePage: React.FC = () => (
  <>
    <Hero />
    <About />
    <SectionDivider />
    <Reveal nebula="left"><Suspense fallback={null}><TaxReformRadar /></Suspense></Reveal>
    <Reveal nebula="right"><News /></Reveal>
    <Reveal nebula="left"><Technologies /></Reveal>
    <Reveal nebula="right"><Fiscal /></Reveal>
    <Reveal nebula="left"><Engineering /></Reveal>
    <Reveal nebula="right"><Projects /></Reveal>
  </>
);
