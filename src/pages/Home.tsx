import React from 'react';
import { Hero } from '../features/about/Hero';
import { Technologies } from '../features/about/Technologies';
import { Engineering } from '../features/about/Engineering';
import { Fiscal } from '../features/about/Fiscal';
import { Blog } from '../features/blog/Blog';
import { RadarReforma } from '../features/radar/RadarReforma';

/** Public landing page — the site's only route today. */
export const Home: React.FC = () => (
  <>
    <Hero />
    <RadarReforma />
    <Technologies />
    <Fiscal />
    <Engineering />
    <Blog />
  </>
);
