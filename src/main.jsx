import { createRoot } from 'react-dom/client';

import Header from './components/common/Header';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';

import Hero from './components/marketing/Hero';
import Problems from './components/marketing/Problems';
import Services from './components/marketing/Services';
import About from './components/marketing/About';
import TechStack from './components/marketing/TechStack';
import RepresentativeEngagements from './components/marketing/RepresentativeEngagements';
import HowWeWork from './components/marketing/HowWeWork';
import TechnologyReviewForm from './components/marketing/TechnologyReviewForm';

import { AuthProvider } from './context/AuthContext';

import CRMLayout from './layouts/CRMLayout';

import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import CookiePolicy from './pages/CookiePolicy';
import CRM from './pages/CRM';
import LeadDetail from './pages/LeadDetail';
import Login from './pages/Login';
import DiscoveryBookingPage from './pages/DiscoveryBookingPage';
import OpportunityPipeline from './pages/OpportunityPipeline';
import './style.css';

function App() {
  const path = window.location.pathname;

  // Login Page
  if (path === '/login') {
    return <Login />;
  }

  // Protected Lead Detail
  // Protected Lead Detail
  if (path.startsWith('/crm/leads/')) {
    return (
      <ProtectedRoute>
        <CRMLayout>
          <LeadDetail />
        </CRMLayout>
      </ProtectedRoute>
    );
  }

  // Protected Opportunity Pipeline
  if (path === '/crm/pipeline') {
    return (
      <ProtectedRoute>
        <CRMLayout>
          <OpportunityPipeline />
        </CRMLayout>
      </ProtectedRoute>
    );
  }

  // Protected CRM Dashboard
  if (path === '/crm') {
    return (
      <ProtectedRoute>
        <CRMLayout>
          <CRM />
        </CRMLayout>
      </ProtectedRoute>
    );
  }

  // Discovery Call Booking Page
  if (path === '/book-discovery-call') {
    return (
      <>
        <Header />

        <main className="pt-[82px] sm:pt-[92px] lg:pt-[104px]">
          <DiscoveryBookingPage />
        </main>

        <Footer />
      </>
    );
  }

  // Privacy Policy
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

  // Terms of Use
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

  // Cookie Policy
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

  // Public Website
  return (
    <>
      <div id="top" />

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

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <App />
  </AuthProvider>,
);
