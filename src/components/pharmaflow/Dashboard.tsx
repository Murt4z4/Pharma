import React, { useEffect, useState } from 'react';
import { TrendingUp, CheckCircle2, Clock, Zap, Plus, ArrowRight } from 'lucide-react';
import { NavPage } from './types';
import { ACTIVITY_FEED } from './data';

interface DashboardProps {
  onNavigate: (page: NavPage) => void;
}

const kpiData = [
  { label: 'Orders Processed', value: 1284, suffix: '', icon: TrendingUp, change: '+12.5%', positive: true },
  { label: 'SAP Sync Rate', value: 99, suffix: '%', icon: CheckCircle2, change: '+0.3%', positive: true },
  { label: 'Pending Approvals', value: 7, suffix: '', icon: Clock, change: '-3', positive: true },
  { label: 'Automation Runs', value: 348, suffix: '', icon: Zap, change: '+28', positive: true },
];

function useCountUp(target: number, duration = 800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return value;
}

const KpiCard: React.FC<{ item: typeof kpiData[0]; index: number }> = ({ item, index }) => {
  const Icon = item.icon;
  const count = useCountUp(item.value, 800 + index * 100);
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '10px',
        padding: '24px',
        boxShadow: '0 5px 20px rgba(100,80,140,0.1), 0 10px 36px rgba(0,0,0,0.05)',
        transition: 'all 200ms ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 30px rgba(100,80,140,0.18)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 5px 20px rgba(100,80,140,0.1), 0 10px 36px rgba(0,0,0,0.05)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <span style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 500, color: 'rgba(45,37,64,0.55)', letterSpacing: '0.01em' }}>
          {item.label}
        </span>
        <div style={{ width: '34px', height: '34px', borderRadius: '8px', backgroundColor: 'rgba(124,58,237,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={16} color="#7C3AED" />
        </div>
      </div>
      <div style={{ fontFamily: 'Space Grotesk', fontSize: '32px', fontWeight: 700, color: '#2d2540', lineHeight: 1, marginBottom: '8px' }}>
        {count}{item.suffix}
      </div>
      <div style={{ fontFamily: 'Space Grotesk', fontSize: '12px', fontWeight: 500, color: item.positive ? '#059669' : '#D97706' }}>
        {item.change} from last month
      </div>
    </div>
  );
};

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'Space Grotesk', fontSize: '28px', fontWeight: 700, color: '#2d2540', marginBottom: '6px' }}>
          Overview
        </h1>
        <p style={{ fontFamily: 'Space Grotesk', fontSize: '14px', color: 'rgba(45,37,64,0.55)' }}>
          Real-time SAP workflow intelligence — Monday, 15 January 2024
        </p>
      </div>

      {/* KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '28px' }}>
        {kpiData.map((item, i) => (
          <KpiCard key={item.label} item={item} index={i} />
        ))}
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '20px' }}>
        {/* Activity Feed */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '10px',
            padding: '24px',
            boxShadow: '0 5px 20px rgba(100,80,140,0.1), 0 10px 36px rgba(0,0,0,0.05)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontFamily: 'Space Grotesk', fontSize: '18px', fontWeight: 600, color: '#2d2540' }}>
              Recent Activity
            </h2>
            <span style={{ fontFamily: 'Space Grotesk', fontSize: '12px', color: '#7C3AED', fontWeight: 500, cursor: 'pointer' }}>
              View all →
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {ACTIVITY_FEED.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  transition: 'background 200ms ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(124,58,237,0.04)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(124,58,237,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 500, color: '#2d2540', marginBottom: '2px' }}>
                    {item.action}
                  </div>
                  <div style={{ fontFamily: 'Space Grotesk', fontSize: '12px', color: 'rgba(45,37,64,0.5)' }}>
                    {item.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Action Card */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '10px',
            padding: '24px',
            boxShadow: '0 5px 20px rgba(100,80,140,0.1), 0 10px 36px rgba(0,0,0,0.05)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <h2 style={{ fontFamily: 'Space Grotesk', fontSize: '18px', fontWeight: 600, color: '#2d2540', marginBottom: '8px' }}>
            Quick Actions
          </h2>
          <p style={{ fontFamily: 'Space Grotesk', fontSize: '13px', color: 'rgba(45,37,64,0.55)', marginBottom: '20px' }}>
            Start a new procurement workflow
          </p>

          {/* New Order CTA */}
          <div
            style={{
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #7C3AED, #9F67FF)',
              padding: '20px',
              marginBottom: '12px',
              cursor: 'pointer',
              transition: 'all 200ms ease',
            }}
            onClick={() => onNavigate('new-order')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(124,58,237,0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Plus size={20} color="#fff" />
              </div>
              <ArrowRight size={18} color="rgba(255,255,255,0.7)" />
            </div>
            <div style={{ fontFamily: 'Space Grotesk', fontSize: '15px', fontWeight: 600, color: '#ffffff', marginBottom: '4px' }}>
              Launch New Order
            </div>
            <div style={{ fontFamily: 'Space Grotesk', fontSize: '12px', color: 'rgba(255,255,255,0.75)' }}>
              AI-powered SAP workflow submission
            </div>
          </div>

          {/* Quick stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
            {[
              { label: 'Active automation rules', value: '4 / 6' },
              { label: 'SAP connection status', value: '🟢 Live' },
              { label: 'Last sync', value: '2 mins ago' },
            ].map((stat) => (
              <div key={stat.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '8px', backgroundColor: 'rgba(124,58,237,0.04)' }}>
                <span style={{ fontFamily: 'Space Grotesk', fontSize: '12px', color: 'rgba(45,37,64,0.6)', fontWeight: 500 }}>{stat.label}</span>
                <span style={{ fontFamily: 'Space Grotesk', fontSize: '12px', color: '#2d2540', fontWeight: 600 }}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
