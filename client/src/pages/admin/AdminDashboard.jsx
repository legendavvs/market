import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useFirestore } from '../../hooks/useFirestore';
import ProductForm from '../../components/admin/ProductForm';
import OrderList from '../../components/admin/OrderList';
import Modal from '../../components/ui/Modal';

export default function AdminDashboard() {
  const { t }    = useTranslation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const {
    data: products, loading: prodLoading,
    add: addProduct, update: updateProduct, remove: removeProduct,
  } = useFirestore('products');
  const { data: orders, loading: ordersLoading } = useFirestore('orders');

  const [tab,         setTab]         = useState('products'); // 'products' | 'orders'
  const [modalOpen,   setModalOpen]   = useState(false);
  const [editing,     setEditing]     = useState(null);
  const [saving,      setSaving]      = useState(false);
  const [toast,       setToast]       = useState('');
  const [deleteId,    setDeleteId]    = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const openAdd  = () => { setEditing(null); setModalOpen(true); };
  const openEdit = (p) => { setEditing(p);   setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditing(null); };

  const handleSave = async (data) => {
    setSaving(true);
    try {
      if (editing) {
        await updateProduct(editing.id, data);
      } else {
        await addProduct(data);
      }
      closeModal();
      showToast(t('admin.saveSuccess'));
    } catch (err) {
      showToast(t('admin.saveError') + ': ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await removeProduct(id);
      setDeleteId(null);
      showToast(t('admin.deleteSuccess'));
    } catch (err) {
      showToast('Error: ' + err.message);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/admin');
  };

  const filteredProducts = products.filter(p =>
    p.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabStyle = (active) => ({
    padding: '10px 20px',
    border: 'none',
    background: active ? 'var(--accent)' : 'var(--bg-elevated)',
    color:  active ? '#fff' : 'var(--text-secondary)',
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  });

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Admin header */}
      <header style={{
        background: 'var(--bg-card)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', height: 60, gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, var(--accent), #60a5fa)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span style={{ fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>
              Power<span style={{ color: 'var(--accent)' }}>Store</span>
            </span>
          </div>
          <span style={{ color: 'var(--border)', fontSize: 20 }}>|</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>{t('admin.dashboard')}</span>
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{user?.email}</span>
          <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
            {t('admin.logout')}
          </button>
        </div>
      </header>

      <div className="container" style={{ padding: '32px 24px' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
          {[
            { label: t('admin.totalProducts'), value: products.length, icon: '📦', color: 'var(--accent)' },
            { label: t('admin.totalOrders'),   value: orders.length,   icon: '🛒', color: '#16a34a' },
          ].map((stat, i) => (
            <div key={i} className="card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ fontSize: 36 }}>{stat.icon}</span>
              <div>
                <p style={{ margin: 0, fontSize: 30, fontWeight: 900, color: stat.color, lineHeight: 1 }}>{stat.value}</p>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <button style={tabStyle(tab === 'products')} onClick={() => setTab('products')}>
            📦 {t('admin.products')} <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 10, padding: '1px 7px', fontSize: 12 }}>{products.length}</span>
          </button>
          <button style={tabStyle(tab === 'orders')} onClick={() => setTab('orders')}>
            🛒 {t('admin.orders')} <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 10, padding: '1px 7px', fontSize: 12 }}>{orders.length}</span>
          </button>
        </div>

        {/* PRODUCTS tab */}
        {tab === 'products' && (
          <div>
            {/* Toolbar */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
                <svg style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input
                  className="input"
                  style={{ paddingLeft: 38 }}
                  placeholder={`${t('common.search')} товарів...`}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="btn btn-primary" onClick={openAdd}>
                + {t('admin.addProduct')}
              </button>
            </div>

            {prodLoading && <div className="spinner" style={{ margin: '40px auto' }} />}

            {!prodLoading && filteredProducts.length === 0 && (
              <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
                <p style={{ fontSize: 40, margin: '0 0 12px' }}>📦</p>
                <p style={{ margin: 0, fontWeight: 600 }}>{t('admin.noProducts')}</p>
              </div>
            )}

            {!prodLoading && filteredProducts.length > 0 && (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th style={{ width: 60 }}>#</th>
                      <th>Фото</th>
                      <th>{t('admin.title')}</th>
                      <th>{t('admin.price')}</th>
                      <th>Параметри</th>
                      <th>Характеристики</th>
                      <th style={{ textAlign: 'center' }}>{t('admin.actions')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((p, i) => (
                      <tr key={p.id}>
                        <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{i + 1}</td>
                        <td>
                          {p.imageUrl
                            ? <img src={p.imageUrl} alt={p.title} style={{ width: 52, height: 40, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)' }} onError={e => e.currentTarget.style.display = 'none'} />
                            : <div style={{ width: 52, height: 40, background: 'var(--bg-elevated)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📷</div>
                          }
                        </td>
                        <td style={{ fontWeight: 700, maxWidth: 260 }}>
                          <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</div>
                        </td>
                        <td style={{ fontWeight: 700, color: 'var(--accent)', whiteSpace: 'nowrap' }}>
                          {Number(p.price).toLocaleString('uk-UA')} ₴
                        </td>
                        <td>
                          {p.parameters?.length > 0
                            ? <span className="badge badge-blue">{p.parameters.length}</span>
                            : <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>—</span>
                          }
                        </td>
                        <td>
                          {p.characteristics?.length > 0
                            ? <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{p.characteristics.length} шт.</span>
                            : <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>—</span>
                          }
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                            <button className="btn btn-secondary btn-sm" onClick={() => openEdit(p)}>
                              ✏️ {t('admin.edit')}
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(p.id)}>
                              🗑 {t('admin.delete')}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ORDERS tab */}
        {tab === 'orders' && (
          <OrderList orders={orders} loading={ordersLoading} />
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={editing ? t('admin.editProduct') : t('admin.addProduct')}
        maxWidth={680}
      >
        <ProductForm
          initial={editing}
          onSave={handleSave}
          onCancel={closeModal}
          loading={saving}
        />
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        title={t('admin.deleteProduct')}
        maxWidth={400}
      >
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>{t('admin.deleteConfirm')}</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button className="btn btn-secondary" onClick={() => setDeleteId(null)}>{t('admin.cancel')}</button>
          <button className="btn btn-danger" onClick={() => handleDelete(deleteId)}>{t('admin.delete')}</button>
        </div>
      </Modal>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 10,
          padding: '12px 20px',
          fontWeight: 600,
          fontSize: 14,
          boxShadow: 'var(--shadow-lg)',
          zIndex: 2000,
          animation: 'fadeIn 0.3s ease',
          color: 'var(--text-primary)',
        }}>
          ✓ {toast}
        </div>
      )}
    </div>
  );
}
