import { createRoot } from 'react-dom/client';
import Hero from './components/Hero';
import './style.css';

createRoot(document.getElementById('root')).render(
  <main>
    <Hero />
  </main>,
);
