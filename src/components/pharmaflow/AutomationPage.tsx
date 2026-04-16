import React, { useState } from 'react';
import { Play, Zap } from 'lucide-react';
import { MOCK_AUTOMATION_RULES } from './data';
import { AutomationRule } from './types';

const categoryColors: Record<string, { bg: string; color: string }> = {
  Inventory: { bg: 'rgba(124,58,237,0.1)', color: '#7C3AED' },
  Sync: { bg: 'rgba(5, 150, 105, 0.1)', color: '#059669' },
  Finance: { bg: 'rgba(59, 130, 246, 0.1)', color: '#3B82F6' },
  Compliance: { bg: 'rgba(217, 119, 6, 0.1)', color: '#D97706' },
  AI: { bg: 'rgba(236, 72, 153, 0.1)', color: '#EC4899' },
};

export const AutomationPage: React.FC = () => {
  const [rules, setRules] = useState<AutomationRule[]>(MOCK_AUTOMATION_RULES);
  const [runningId, setRunningId] = useState<string | null>(null);

  const toggleRule = (id: string) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)));
  };

  const runNow = (id: string) => {
    setRunningId(id);
    setTimeout(() => {
      setRunningId(null);
      setRules((prev) =>
        prev.map((r) =>
          r.id === id ? { ...r, lastRun: new Date().toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' }).replace(',', '') } : r
        )
      );
    }, 2000);
  };

  const activeCount = rules.filter((r) => r.enabled).length;

  return (
    <div>
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontFamily: 'Space Grotesk', fontSize: '28px', fontWeight: 700, color: '#2d2540', marginBottom: '6px' }}>
            Automation
          </h1>
          <p style={{ fontFamily: 'Space Grotesk', fontSize: '14px', color: 'rgba(45,37,64,0.55)' }}>
            {activeCount} of {rules.length} rules active — SAP + Neptune workflow engine
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'rgba(5,150,105,0.08)' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#059669' }} />
          <span style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 600, color: '#059669' }}>
            Workflow Engine Active
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {rules.map((rule) => {
          const catStyle = categoryColors[rule.category] || { bg: 'rgba(124,58,237,0.1)', color: '#7C3AED' };
          const isRunning = runningId === rule.id;

          return (
            <div
              key={rule.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '10px',
                padding: '20px 24px',
                boxShadow: '0 5px 20px rgba(100,80,140,0.1), 0 10px 36px rgba(0,0,0,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                transition: 'all 200ms ease',
                opacity: rule.enabled ? 1 : 0.7,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(100,80,140,0.14)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(100,80,140,0.1), 0 10px 36px rgba(0,0,0,0.05)';
              }}
            >
              {/* Icon */}
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', backgroundColor: catStyle.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Zap size={18} color={catStyle.color} />
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ fontFamily: 'Space Grotesk', fontSize: '14px', fontWeight: 600, color: '#2d2540' }}>
                    {rule.name}
                  </span>
                  <span style={{ padding: '2px 8px', borderRadius: '4px', backgroundColor: catStyle.bg, fontFamily: 'Space Grotesk', fontSize: '11px', fontWeight: 600, color: catStyle.color }}>
                    {rule.category}
                  </span>
                </div>
                <p style={{ fontFamily: 'Space Grotesk', fontSize: '12px', color: 'rgba(45,37,64,0.55)', marginBottom: '6px' }}>
                  {rule.description}
                </p>
                <span style={{ fontFamily: 'Space Grotesk', fontSize: '11px', color: 'rgba(45,37,64,0.4)' }}>
                  Last run: {rule.lastRun}
                </span>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                {/* Run Now button */}
                <button
                  onClick={() => runNow(rule.id)}
                  disabled={isRunning}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: '1.5px solid rgba(45,37,64,0.15)',
                    backgroundColor: 'transparent',
                    fontFamily: 'Space Grotesk',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: isRunning ? '#7C3AED' : 'rgba(45,37,64,0.65)',
                    cursor: isRunning ? 'default' : 'pointer',
                    transition: 'all 200ms ease',
                    borderColor: isRunning ? '#7C3AED' : 'rgba(45,37,64,0.15)',
                  }}
                  onMouseEnter={(e) => {
                    if (!isRunning) {
                      e.currentTarget.style.borderColor = '#7C3AED';
                      e.currentTarget.style.color = '#7C3AED';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isRunning) {
                      e.currentTarget.style.borderColor = 'rgba(45,37,64,0.15)';
                      e.currentTarget.style.color = 'rgba(45,37,64,0.65)';
                    }
                  }}
                >
                  <Play size={12} style={{ animation: isRunning ? 'spin-smooth 1s linear infinite' : 'none' }} />
                  {isRunning ? 'Running…' : 'Run Now'}
                </button>

                {/* Toggle */}
                <button
                  onClick={() => toggleRule(rule.id)}
                  style={{
                    width: '44px',
                    height: '24px',
                    borderRadius: '12px',
                    backgroundColor: rule.enabled ? '#7C3AED' : 'rgba(45,37,64,0.15)',
                    border: 'none',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'background 200ms ease',
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      position: 'absolute',
                      top: '3px',
                      left: rule.enabled ? '23px' : '3px',
                      transition: 'left 200ms ease',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                    }}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
