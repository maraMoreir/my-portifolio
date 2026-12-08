import React from 'react';
import { Hero } from '../features/about/Hero';
import { Technologies } from '../features/about/Technologies';
import { Engineering } from '../features/about/Engineering';
import { Fiscal } from '../features/about/Fiscal';
import { Projects } from '../features/projects/Projects';
import { Blog } from '../features/blog/Blog';
import { RadarReforma } from '../features/radar/RadarReforma';
import { Novidades } from '../features/novidades/Novidades';

/** Public landing page, in the order of Silmara's page map. */
export const Home: React.FC = () => (
  <>
    <Hero />
    <RadarReforma />
    <Novidades />
    <Technologies />
    <Fiscal />
    <Engineering />
    <Projects />
    <Blog />
  </>
);
