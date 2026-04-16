import React, { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

interface ToastProps {
  orderId: string;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ orderId, onDismiss }) => {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    const auto = setTimeout(() => handleDismiss(), 5000);
    return () => { clearTimeout(t); clearTimeout(auto); };
  }, []);

  const handleDismiss = () => {
    setLeaving(true);
    setTimeout(() => onDismiss(), 300);
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        animation: leaving ? 'slide-out-right 300ms ease forwards' : visible ? 'slide-in-right 300ms ease forwards' : 'none',
        opacity: visible ? 1 : 0,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          backgroundColor: '#ffffff',
          borderRadius: '10px',
          padding: '14px 18px',
          boxShadow: '0 8px 30px rgba(100,80,140,0.2), 0 2px 8px rgba(0,0,0,0.08)',
          border: '1.5px solid rgba(5,150,105,0.2)',
          minWidth: '320px',
          maxWidth: '400px',
        }}
      >
        <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(5,150,105,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <CheckCircle2 size={18} color="#059669" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 600, color: '#2d2540', marginBottom: '2px' }}>
            SAP sync confirmed
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: '#7C3AED' }}>
            Order #{orderId}
          </div>
        </div>
        <button
          onClick={handleDismiss}
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'rgba(45,37,64,0.4)',
            transition: 'all 200ms ease',
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(45,37,64,0.08)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};
