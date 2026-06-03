import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Hero from './components/Hero';
import './style.css';

createRoot(document.getElementById('root')).render(
  <main>
    <Header />
    <Hero />
  </main>,
);
