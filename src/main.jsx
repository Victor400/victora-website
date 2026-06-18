import { createRoot } from 'react-dom/client';

import Header from './components/Header';
import Hero from './components/Hero';
import Problems from './components/Problems';
import Services from './components/Services';
import About from './components/About';
import TechStack from './components/TechStack';
import RepresentativeEngagements from './components/RepresentativeEngagements';
import HowWeWork from './components/HowWeWork';
import TechnologyReviewForm from './components/TechnologyReviewForm';
import Footer from './components/Footer';

import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import CookiePolicy from './pages/CookiePolicy';
import CRM from './pages/CRM';
import LeadDetail from './pages/LeadDetail';

import './style.css';

function App() {
  const path = window.location.pathname;

  if (path.startsWith('/crm/leads/')) {
    return (
      <>
        <Header />
        <main className="pt-[82px] sm:pt-[92px] lg:pt-[104px]">
          <LeadDetail />
        </main>
        <Footer />
      </>
    );
  }

  if (path === '/crm') {
    return (
      <>
        <Header />
        <main className="pt-[82px] sm:pt-[92px] lg:pt-[104px]">
          <CRM />
        </main>
        <Footer />
      </>
    );
  }

  if (path === '/privacy-policy') {
    return (
      <>
        <Header />
        <main className="pt-[82px] sm:pt-[92px] lg:pt-[104px]">
          <PrivacyPolicy />
        </main>
        <Footer />
      </>
    );
  }

  if (path === '/terms-of-use') {
    return (
      <>
        <Header />
        <main className="pt-[82px] sm:pt-[92px] lg:pt-[104px]">
          <TermsOfUse />
        </main>
        <Footer />
      </>
    );
  }

  if (path === '/cookie-policy') {
    return (
      <>
        <Header />
        <main className="pt-[82px] sm:pt-[92px] lg:pt-[104px]">
          <CookiePolicy />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div id="top"></div>

      <Header />

      <main className="pt-[82px] sm:pt-[92px] lg:pt-[104px]">
        <Hero />
        <Problems />
        <Services />
        <About />
        <TechStack />
        <RepresentativeEngagements />
        <HowWeWork />
        <TechnologyReviewForm />
      </main>

      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
