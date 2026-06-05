import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Hero from './components/Hero';
import Problems from './components/Problems';
import Services from './components/Services';
import About from './components/About';
import TechStack from './components/TechStack';
import './style.css';

createRoot(document.getElementById('root')).render(
  <main>
    <Header />
    <Hero />
    <Problems />
    <Services />
    <About />
    <TechStack />
  </main>,
);
