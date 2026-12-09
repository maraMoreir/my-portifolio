import React from 'react';
import { Hero } from '../features/about/Hero';
import { Technologies } from '../features/about/Technologies';
import { Engineering } from '../features/about/Engineering';
import { Fiscal } from '../features/about/Fiscal';
import { Projects } from '../features/projects/Projects';
import { TaxReformRadar } from '../features/radar/TaxReformRadar';
import { News } from '../features/news/News';
import { Reveal } from '../shared/animations/Reveal';

/** Route "/": the landing page, with the sections in the order of Silmara's page map. */
export const HomePage: React.FC = () => (
  <>
    <Hero />
    <Reveal nebula="left"><TaxReformRadar /></Reveal>
    <Reveal nebula="right"><News /></Reveal>
    <Reveal nebula="left"><Technologies /></Reveal>
    <Reveal nebula="right"><Fiscal /></Reveal>
    <Reveal nebula="left"><Engineering /></Reveal>
    <Reveal nebula="right"><Projects /></Reveal>
  </>
);
