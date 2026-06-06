import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Hero from './components/Hero';
import Problems from './components/Problems';
import Services from './components/Services';
import About from './components/About';
import TechStack from './components/TechStack';
import RepresentativeEngagements from './components/RepresentativeEngagements';
import HowWeWork from './components/HowWeWork';
import './style.css';

createRoot(document.getElementById('root')).render(
  <main className="pt-[82px] sm:pt-[92px] lg:pt-[104px]">
    <Header />
    <Hero />
    <Problems />
    <Services />
    <About />
    <TechStack />
    <RepresentativeEngagements />
    <HowWeWork />
  </main>,
);

createRoot(document.getElementById('root')).render(
  <>
    <Header />
    <main className="pt-[82px] sm:pt-[92px] lg:pt-[104px]">
      <Hero />
      <Problems />
      <Services />
      <About />
      <TechStack />
      <CaseStudies />
    </main>
  </>,
);
