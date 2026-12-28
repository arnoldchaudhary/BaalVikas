import { useState } from 'react';
import { MailWarning } from 'lucide-react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useApp } from '../../contexts/AppContext';

export default function AppLayout({ children, pageKey, onOpenModal, onToggleNotif, notifCount, onOpenSearch }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, openModal } = useApp();

  return (
    <div id="app" style={{ display: 'flex' }}>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-area">
        <Topbar
          onOpenSidebar={() => setSidebarOpen(prev => !prev)}
          onOpenModal={onOpenModal}
          onToggleNotif={onToggleNotif}
          notifCount={notifCount}
          onOpenSearch={onOpenSearch}
        />
        <div className="content-area">
          {user && user.emailVerified === false && (
            <div className="verify-banner" role="status">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MailWarning size={18} style={{ color: '#9C6200', flexShrink: 0 }} />
                <span>Verify <strong>{user.email}</strong> to keep password recovery active.</span>
              </div>
              <button type="button" className="btn btn-sm" onClick={() => openModal('verifyEmail')}
                style={{ background: '#F4A91F', color: '#1E1C19', fontWeight: 800, border: 'none', flexShrink: 0 }}>
                Verify Email
              </button>
            </div>
          )}
          <div className="page-enter" key={pageKey}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
