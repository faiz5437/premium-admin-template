import React, { useState } from 'react';
import { 
  Box, 
  Layers, 
  MessageSquare, 
  Table as TableIcon, 
  Zap,
  Info,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Plus,
  Trash,
  ChevronRight
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import DataTable from '../../components/ui/DataTable';
import styles from './DashboardOverview.module.css'; // Reusing styles or specific ones

const ComponentsShowcase: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSize, setModalSize] = useState<'sm' | 'md' | 'lg' | 'full'>('md');

  const openModal = (size: any) => {
    setModalSize(size);
    setIsModalOpen(true);
  };

  const demoData = [
    { id: 1, name: 'Product Alpha', category: 'Software', status: 'Active', price: '$299' },
    { id: 2, name: 'Beta Module', category: 'Hardware', status: 'Inactive', price: '$1,200' },
    { id: 3, name: 'Gamma Service', category: 'API', status: 'Pending', price: '$50/mo' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      <header>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
          TEMPLATE FEATURES
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          A showcase of all UI components and logic available in this template.
        </p>
      </header>

      {/* Buttons Section */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', color: 'var(--text-main)' }}>
          Buttons & Actions
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost Button</Button>
          <Button variant="danger" leftIcon={<Trash size={16} />}>Danger Action</Button>
          <Button isLoading>Processing...</Button>
          <Button disabled>Disabled State</Button>
        </div>
      </section>

      {/* Modals Section */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', color: 'var(--text-main)' }}>
          Interactive Modals
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Button variant="outline" onClick={() => openModal('sm')}>Small Modal</Button>
          <Button variant="outline" onClick={() => openModal('md')}>Medium Modal</Button>
          <Button variant="outline" onClick={() => openModal('lg')}>Large Modal</Button>
          <Button variant="outline" onClick={() => openModal('full')}>Full Screen</Button>
        </div>
      </section>

      {/* Data Table Section */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', color: 'var(--text-main)' }}>
          Data Tables
        </h2>
        <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-color)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
          <DataTable
            data={demoData}
            columns={[
              { header: 'Product Name', accessor: 'name' },
              { header: 'Category', accessor: 'category' },
              { header: 'Price', accessor: 'price' },
              { header: 'Status', accessor: (item) => (
                <span style={{ 
                  padding: '0.25rem 0.625rem', 
                  fontSize: '0.75rem', 
                  fontWeight: 700,
                  background: item.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(100, 116, 139, 0.1)', 
                  color: item.status === 'Active' ? '#10b981' : '#64748b',
                  borderRadius: '6px'
                }}>
                  {item.status}
                </span>
              )},
            ]}
          />
        </div>
      </section>

      {/* Auth Features Section */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', color: 'var(--text-main)' }}>
          Auth & Security
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div style={{ padding: '1.75rem', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-main)' }}>Login / Register</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Secure authentication flow with JWT simulation.</p>
          </div>
          <div style={{ padding: '1.75rem', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-main)' }}>OTP Verification</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Auto-focusing code entry for email/phone verification.</p>
          </div>
          <div style={{ padding: '1.75rem', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-main)' }}>Protected Routes</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Automatic redirection for unauthenticated users.</p>
          </div>
        </div>
      </section>

      {/* API & State Section */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', color: 'var(--text-main)' }}>
          API & State Management
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: 'white', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(51, 65, 85, 0.05)', color: 'var(--primary)', borderRadius: '10px' }}>
              <Zap size={20} />
            </div>
            <div>
              <strong style={{ display: 'block', color: 'var(--text-main)' }}>TanStack Query Integration</strong>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Optimized fetching, caching, and mutation states.</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: 'white', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(71, 85, 105, 0.05)', color: 'var(--accent)', borderRadius: '10px' }}>
              <Layers size={20} />
            </div>
            <div>
              <strong style={{ display: 'block', color: 'var(--text-main)' }}>Zustand Global Store</strong>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Lightweight state management for Auth and UI settings.</span>
            </div>
          </div>
        </div>
      </section>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={`${modalSize.toUpperCase()} MODAL`}
        size={modalSize}
      >
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <Box size={48} style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' }}>COMPONENTS ARE READY</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            This modal is fully responsive and supports multiple sizes. 
            You can put any content here, including forms or complex data.
          </p>
          <Button variant="primary" style={{ width: '100%' }} onClick={() => setIsModalOpen(false)}>
            Got it, thanks!
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default ComponentsShowcase;
