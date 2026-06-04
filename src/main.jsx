import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Hero from './components/Hero';
import Problems from './components/Problems';
import './style.css';

createRoot(document.getElementById('root')).render(
  <main>
    <Header />
    <Hero />
    <Problems />
  </main>,
);
