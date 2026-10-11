import { useState } from 'react';

import CRMHeader from '../components/crm/CRMHeader';
import CRMSidebar from '../components/crm/CRMSidebar';

export default function CRMLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  async function handleLogout() {
    const apiBaseUrl = 'http://127.0.0.1:8000/api/auth';

    try {
      const csrfResponse = await fetch(`${apiBaseUrl}/csrf/`, {
        method: 'GET',
        credentials: 'include',
      });

      if (!csrfResponse.ok) {
        throw new Error('Unable to initialise secure logout.');
      }

      const csrfData = await csrfResponse.json();

      if (!csrfData.csrfToken) {
        throw new Error('Unable to obtain a CSRF token.');
      }

      const response = await fetch(`${apiBaseUrl}/logout/`, {
        method: 'POST',
        headers: {
          'X-CSRFToken': csrfData.csrfToken,
        },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`Logout failed with status ${response.status}.`);
      }
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      window.location.href = '/login';
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">
      <CRMSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="min-w-0">
        <CRMHeader
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          onLogout={handleLogout}
        />

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
