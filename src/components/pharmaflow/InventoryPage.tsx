import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { MOCK_INVENTORY } from './data';

export const InventoryPage: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'Space Grotesk', fontSize: '28px', fontWeight: 700, color: '#2d2540', marginBottom: '6px' }}>
          Inventory
        </h1>
        <p style={{ fontFamily: 'Space Grotesk', fontSize: '14px', color: 'rgba(45,37,64,0.55)' }}>
          Real-time stock levels and reorder monitoring — {MOCK_INVENTORY.length} products tracked
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {MOCK_INVENTORY.map((item) => {
          const utilization = Math.round((item.stock / item.capacity) * 100);
          const isLow = item.stock <= item.reorderThreshold;
          const barColor = isLow ? '#D97706' : utilization > 70 ? '#059669' : '#7C3AED';

          return (
            <div
              key={item.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '10px',
                padding: '22px',
                boxShadow: '0 5px 20px rgba(100,80,140,0.1), 0 10px 36px rgba(0,0,0,0.05)',
                transition: 'all 200ms ease',
                border: isLow ? '1.5px solid rgba(217,119,6,0.3)' : '1.5px solid transparent',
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
                <div>
                  <h3 style={{ fontFamily: 'Space Grotesk', fontSize: '14px', fontWeight: 600, color: '#2d2540', marginBottom: '4px' }}>
                    {item.product}
                  </h3>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: 'rgba(45,37,64,0.45)' }}>
                    {item.id}
                  </span>
                </div>
                {isLow && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '3px 8px', borderRadius: '5px', backgroundColor: 'rgba(217,119,6,0.1)' }}>
                    <AlertTriangle size={11} color="#D97706" />
                    <span style={{ fontFamily: 'Space Grotesk', fontSize: '11px', fontWeight: 600, color: '#D97706' }}>Low Stock</span>
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontFamily: 'Space Grotesk', fontSize: '24px', fontWeight: 700, color: '#2d2540' }}>
                    {item.stock.toLocaleString()}
                  </span>
                  <span style={{ fontFamily: 'Space Grotesk', fontSize: '13px', color: 'rgba(45,37,64,0.45)', alignSelf: 'flex-end', paddingBottom: '4px' }}>
                    / {item.capacity.toLocaleString()} {item.unit}
                  </span>
                </div>
                {/* Progress bar */}
                <div style={{ height: '6px', backgroundColor: 'rgba(45,37,64,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${utilization}%`,
                      backgroundColor: barColor,
                      borderRadius: '3px',
                      transition: 'width 600ms ease',
                    }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                  <span style={{ fontFamily: 'Space Grotesk', fontSize: '11px', color: 'rgba(45,37,64,0.45)' }}>Stock utilization</span>
                  <span style={{ fontFamily: 'Space Grotesk', fontSize: '11px', fontWeight: 600, color: barColor }}>{utilization}%</span>
                </div>
              </div>

              <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: 'rgba(124,58,237,0.04)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Space Grotesk', fontSize: '11px', color: 'rgba(45,37,64,0.55)', fontWeight: 500 }}>Reorder threshold</span>
                <span style={{ fontFamily: 'Space Grotesk', fontSize: '12px', fontWeight: 600, color: '#2d2540' }}>
                  {item.reorderThreshold.toLocaleString()} {item.unit}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
