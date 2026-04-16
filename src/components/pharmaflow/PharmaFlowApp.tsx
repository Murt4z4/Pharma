import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Dashboard } from './Dashboard';
import { NewOrderForm } from './NewOrderForm';
import { OrdersPage } from './OrdersPage';
import { InventoryPage } from './InventoryPage';
import { AutomationPage } from './AutomationPage';
import { Toast } from './Toast';
import { NavPage } from './types';

interface SubmittedOrder {
  product: string;
  quantity: number;
  supplier: string;
}

export const PharmaFlowApp: React.FC = () => {
  const [activePage, setActivePage] = useState<NavPage>('dashboard');
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);
  const [showToast, setShowToast] = useState(false);

  const handleOrderCreated = (order: SubmittedOrder) => {
    setSubmittedOrder(order);
    setTimeout(() => setShowToast(true), 300);
  };

  const handleNavigate = (page: NavPage) => {
    setActivePage(page);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'new-order':
        return (
          <NewOrderForm
            onNavigate={(page) => {
              setActivePage(page);
            }}
            onOrderCreated={handleOrderCreated}
          />
        );
      case 'orders':
        return <OrdersPage newOrder={submittedOrder} />;
      case 'inventory':
        return <InventoryPage />;
      case 'automation':
        return <AutomationPage />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: '#faf8ff',
        fontFamily: 'Space Grotesk, sans-serif',
        position: 'relative',
      }}
    >
      {/* Dot grid background */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(124,58,237,0.12) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Sidebar */}
      <Sidebar activePage={activePage} onNavigate={handleNavigate} />

      {/* Main content */}
      <main
        style={{
          marginLeft: '240px',
          flex: 1,
          padding: '40px 40px',
          position: 'relative',
          zIndex: 1,
          minHeight: '100vh',
        }}
      >
        {renderPage()}
      </main>

      {/* Toast */}
      {showToast && (
        <Toast
          orderId="ORD-2024-PH-00847"
          onDismiss={() => setShowToast(false)}
        />
      )}
    </div>
  );
};
