import React from 'react';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Zap,
  User,
  Activity,
} from 'lucide-react';
import { NavPage } from './types';

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
}

const navItems = [
  { id: 'dashboard' as NavPage, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'orders' as NavPage, label: 'Orders', icon: ShoppingCart },
  { id: 'inventory' as NavPage, label: 'Inventory', icon: Package },
  { id: 'automation' as NavPage, label: 'Automation', icon: Zap },
];

export const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate }) => {
  return (
    <div
      style={{
        width: '240px',
        minWidth: '240px',
        height: '100vh',
        backgroundColor: '#ffffff',
        borderRight: '1px solid rgba(45, 37, 64, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Logo */}
      <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(45, 37, 64, 0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #7C3AED, #9F67FF)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Activity size={16} color="#fff" />
          </div>
          <div>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '16px', color: '#2d2540', lineHeight: 1 }}>
              PharmaFlow
            </div>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 400, fontSize: '11px', color: 'rgba(45,37,64,0.5)', marginTop: '2px' }}>
              SAP Workflow Suite
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '16px 12px', flex: 1 }}>
        <div style={{ marginBottom: '4px' }}>
          <span style={{ fontFamily: 'Space Grotesk', fontSize: '10px', fontWeight: 600, color: 'rgba(45,37,64,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0 8px' }}>
            Main Menu
          </span>
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id || (activePage === 'new-order' && item.id === 'orders');
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '9px 12px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                marginBottom: '2px',
                backgroundColor: isActive ? '#7C3AED' : 'transparent',
                color: isActive ? '#ffffff' : 'rgba(45,37,64,0.6)',
                fontFamily: 'Space Grotesk',
                fontWeight: isActive ? 600 : 500,
                fontSize: '14px',
                transition: 'all 200ms ease',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'rgba(124,58,237,0.08)';
                  e.currentTarget.style.color = '#7C3AED';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'rgba(45,37,64,0.6)';
                }
              }}
            >
              <Icon size={17} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* User Profile */}
      <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(45, 37, 64, 0.08)' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 12px',
            borderRadius: '8px',
            backgroundColor: 'rgba(124,58,237,0.05)',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #7C3AED, #9F67FF)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <User size={14} color="#fff" />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: '13px', color: '#2d2540', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Dr. Sarah Chen
            </div>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 400, fontSize: '11px', color: 'rgba(45,37,64,0.5)' }}>
              Procurement Manager
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
