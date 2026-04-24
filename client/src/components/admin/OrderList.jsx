import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function OrderList({ orders, loading }) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(null);

  if (loading) return <div className="spinner" style={{ margin: '40px auto' }} />;

  if (!orders || orders.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
        <p style={{ fontSize: 40, margin: '0 0 12px' }}>📦</p>
        <p style={{ margin: 0, fontWeight: 600 }}>{t('admin.noOrders')}</p>
      </div>
    );
  }

  const formatDate = (ts) => {
    if (!ts) return '—';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleString('uk-UA', { dateStyle: 'short', timeStyle: 'short' });
  };

  const formatPrice = (n) => Number(n || 0).toLocaleString('uk-UA') + ' ₴';

  const orderTotal = (order) =>
    (order.items || []).reduce((s, i) => s + (i.price || 0) * (i.quantity || 1), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {orders.map((order) => (
        <div key={order.id} className="card" style={{ overflow: 'hidden' }}>
          {/* Header row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr auto auto',
              gap: 16,
              padding: '14px 18px',
              alignItems: 'center',
              cursor: 'pointer',
            }}
            onClick={() => setExpanded(expanded === order.id ? null : order.id)}
          >
            <div>
              <p style={{ margin: 0, fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('admin.orderDate')}</p>
              <p style={{ margin: '4px 0 0', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                {formatDate(order.createdAt)}
              </p>
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('admin.customer')}</p>
              <p style={{ margin: '4px 0 0', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                {order.customerData?.name || '—'}
              </p>
              <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--text-secondary)' }}>
                {order.customerData?.phone || ''}
              </p>
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('admin.orderTotal')}</p>
              <p style={{ margin: '4px 0 0', fontSize: 16, fontWeight: 800, color: 'var(--accent)' }}>
                {formatPrice(orderTotal(order))}
              </p>
            </div>
            <div>
              <span className="badge badge-blue">
                {(order.items || []).length} поз.
              </span>
            </div>
            {/* Expand chevron */}
            <div style={{
              color: 'var(--text-muted)',
              transform: expanded === order.id ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease',
              fontSize: 18,
              lineHeight: 1,
            }}>
              ▾
            </div>
          </div>

          {/* Collapsed detail */}
          {expanded === order.id && (
            <div style={{
              borderTop: '1px solid var(--border)',
              padding: '16px 18px',
              background: 'var(--bg-secondary)',
              animation: 'fadeIn 0.2s ease',
            }}>
              {/* Customer info */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 16 }}>
                {[
                  { label: "Ім'я", value: order.customerData?.name },
                  { label: 'Телефон',  value: order.customerData?.phone },
                  { label: 'Email',    value: order.customerData?.email },
                  { label: 'Адреса',   value: order.customerData?.address },
                  { label: 'Коментар', value: order.customerData?.comment },
                ].filter(f => f.value).map((f, i) => (
                  <div key={i}>
                    <p style={{ margin: 0, fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{f.label}</p>
                    <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{f.value}</p>
                  </div>
                ))}
              </div>

              {/* Items table */}
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>{t('cart.item')}</th>
                      <th>{t('cart.param')}</th>
                      <th style={{ textAlign: 'center' }}>{t('cart.qty')}</th>
                      <th style={{ textAlign: 'right' }}>{t('cart.unitPrice')}</th>
                      <th style={{ textAlign: 'right' }}>{t('cart.total')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(order.items || []).map((item, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 600 }}>{item.title}</td>
                        <td>
                          {item.selectedParameter
                            ? <span className="badge badge-blue">{item.selectedParameter}</span>
                            : <span style={{ color: 'var(--text-muted)' }}>—</span>
                          }
                        </td>
                        <td style={{ textAlign: 'center' }}>{item.quantity}</td>
                        <td style={{ textAlign: 'right' }}>{formatPrice(item.price)}</td>
                        <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--accent)' }}>
                          {formatPrice(item.price * item.quantity)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ textAlign: 'right', marginTop: 12, fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>
                {t('admin.orderTotal')}: {formatPrice(orderTotal(order))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
