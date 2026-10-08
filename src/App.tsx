import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Vault from './pages/Vault';
import Passport from './pages/Passport';
import Playground from './pages/Playground';
import Analytics from './pages/Analytics';

function AppContent() {
  const { activeView } = useApp();

  const pageMap = {
    dashboard:  <Dashboard />,
    vault:      <Vault />,
    passport:   <Passport />,
    playground: <Playground />,
    analytics:  <Analytics />,
  };

  return (
    <div className="flex h-screen overflow-hidden grid-pattern" style={{ background: '#0F172A' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Ambient gradients */}
        <div
          className="pointer-events-none absolute top-0 right-0 w-96 h-96 opacity-[0.04] blur-3xl rounded-full"
          style={{ background: 'radial-gradient(circle, #6366F1, transparent)' }}
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 opacity-[0.04] blur-3xl rounded-full"
          style={{ background: 'radial-gradient(circle, #10B981, transparent)' }}
        />
        {pageMap[activeView]}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
