import React from 'react';
import { Hero } from '../features/about/Hero';
import { Technologies } from '../features/about/Technologies';
import { Engineering } from '../features/about/Engineering';
import { Fiscal } from '../features/about/Fiscal';
import { Projects } from '../features/projects/Projects';
import { TaxReformRadar } from '../features/radar/TaxReformRadar';
import { News } from '../features/news/News';

/** Route "/": the landing page, with the sections in the order of Silmara's page map. */
export const HomePage: React.FC = () => (
  <>
    <Hero />
    <TaxReformRadar />
    <News />
    <Technologies />
    <Fiscal />
    <Engineering />
    <Projects />
  </>
);
