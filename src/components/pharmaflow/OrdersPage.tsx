import React from 'react';
import { Order } from './types';
import { MOCK_ORDERS } from './data';

interface OrdersPageProps {
  newOrder?: { product: string; quantity: number; supplier: string } | null;
}

const StatusBadge: React.FC<{ status: Order['status'] }> = ({ status }) => {
  const config = {
    Completed: { bg: 'rgba(5, 150, 105, 0.1)', color: '#059669' },
    Pending: { bg: 'rgba(217, 119, 6, 0.1)', color: '#D97706' },
    Processing: { bg: 'rgba(124, 58, 237, 0.1)', color: '#7C3AED' },
  };
  const { bg, color } = config[status];
  return (
    <span style={{ padding: '3px 10px', borderRadius: '5px', backgroundColor: bg, fontFamily: 'Space Grotesk', fontSize: '12px', fontWeight: 600, color }}>
      {status}
    </span>
  );
};

const SapBadge: React.FC<{ synced: boolean }> = ({ synced }) => (
  <span style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    fontFamily: 'Space Grotesk',
    fontSize: '12px',
    fontWeight: 500,
    color: synced ? '#059669' : 'rgba(45,37,64,0.4)',
  }}>
    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: synced ? '#059669' : 'rgba(45,37,64,0.3)' }} />
    {synced ? 'Synced' : 'Pending'}
  </span>
);

export const OrdersPage: React.FC<OrdersPageProps> = ({ newOrder }) => {
  const orders = newOrder
    ? [
        {
          id: 'ORD-2024-PH-00847',
          product: newOrder.product,
          supplier: newOrder.supplier,
          quantity: newOrder.quantity,
          status: 'Processing' as const,
          sapSync: true,
          date: new Date().toISOString().split('T')[0],
        },
        ...MOCK_ORDERS.slice(1),
      ]
    : MOCK_ORDERS;

  return (
    <div>
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontFamily: 'Space Grotesk', fontSize: '28px', fontWeight: 700, color: '#2d2540', marginBottom: '6px' }}>
            Orders
          </h1>
          <p style={{ fontFamily: 'Space Grotesk', fontSize: '14px', color: 'rgba(45,37,64,0.55)' }}>
            {orders.length} orders — all SAP-integrated procurement records
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['All', 'Completed', 'Processing', 'Pending'].map((f) => (
            <button
              key={f}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                border: f === 'All' ? 'none' : '1.5px solid rgba(45,37,64,0.12)',
                backgroundColor: f === 'All' ? '#7C3AED' : 'transparent',
                fontFamily: 'Space Grotesk',
                fontSize: '12px',
                fontWeight: 600,
                color: f === 'All' ? '#fff' : 'rgba(45,37,64,0.6)',
                cursor: 'pointer',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '10px',
          boxShadow: '0 5px 20px rgba(100,80,140,0.1), 0 10px 36px rgba(0,0,0,0.05)',
          overflow: 'hidden',
        }}
      >
        {/* Table header */}
        <div style={{ padding: '0 0', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(45,37,64,0.08)' }}>
                {['Order ID', 'Product', 'Supplier', 'Qty', 'Status', 'SAP Sync', 'Date'].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: '14px 20px',
                      textAlign: 'left',
                      fontFamily: 'Space Grotesk',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'rgba(45,37,64,0.45)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      whiteSpace: 'nowrap',
                      backgroundColor: 'rgba(124,58,237,0.02)',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order, i) => (
                <tr
                  key={order.id}
                  style={{
                    borderBottom: i < orders.length - 1 ? '1px solid rgba(45,37,64,0.06)' : 'none',
                    transition: 'background 200ms ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(124,58,237,0.03)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', fontWeight: 500, color: '#7C3AED' }}>
                      {order.id}
                    </span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 500, color: '#2d2540' }}>
                      {order.product}
                    </span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ fontFamily: 'Space Grotesk', fontSize: '13px', color: 'rgba(45,37,64,0.65)' }}>
                      {order.supplier}
                    </span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 600, color: '#2d2540' }}>
                      {order.quantity.toLocaleString()}
                    </span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <StatusBadge status={order.status} />
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <SapBadge synced={order.sapSync} />
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ fontFamily: 'Space Grotesk', fontSize: '12px', color: 'rgba(45,37,64,0.5)' }}>
                      {new Date(order.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
