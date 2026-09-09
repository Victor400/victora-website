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
import DiscoveryCalls from './pages/DiscoveryCalls';
import OpportunityPipeline from './pages/OpportunityPipeline';

import './style.css';

function App() {
  const path = window.location.pathname;

  // Login
  if (path === '/login') {
    return <Login />;
  }

  // Lead detail
  if (path.startsWith('/crm/leads/')) {
    return (
      <ProtectedRoute>
        <CRMLayout>
          <LeadDetail />
        </CRMLayout>
      </ProtectedRoute>
    );
  }

  // Discovery workspace
  if (path === '/crm/discovery') {
    return (
      <ProtectedRoute>
        <CRMLayout>
          <DiscoveryCalls />
        </CRMLayout>
      </ProtectedRoute>
    );
  }

  // Opportunity pipeline
  if (path === '/crm/pipeline') {
    return (
      <ProtectedRoute>
        <CRMLayout>
          <OpportunityPipeline />
        </CRMLayout>
      </ProtectedRoute>
    );
  }

  // CRM dashboard
  if (path === '/crm') {
    return (
      <ProtectedRoute>
        <CRMLayout>
          <CRM />
        </CRMLayout>
      </ProtectedRoute>
    );
  }

  // Public discovery booking
  if (path === '/crm/book-discovery-call') {
    return (
      <ProtectedRoute>
        <CRMLayout>
          <DiscoveryBookingPage />
        </CRMLayout>
      </ProtectedRoute>
    );
  }
  // Public booking page
  if (path === '/book-discovery-call') {
    return <DiscoveryBookingPage />;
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
