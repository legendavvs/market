import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useFirestore } from '../hooks/useFirestore';

export default function Cart() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();
  const { add: addOrder } = useFirestore('orders');

  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', comment: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const setField = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };

  const validate = () => {
    const err = {};
    if (!form.name.trim())    err.name    = t('cart.validation.nameRequired');
    if (!form.phone.trim())   err.phone   = t('cart.validation.phoneRequired');
    if (!form.email.trim())   err.email   = t('cart.validation.emailRequired');
    if (!form.address.trim()) err.address = t('cart.validation.addressRequired');
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) { setErrors(err); return; }

    setSubmitting(true);
    try {
      await addOrder({
        customerData: form,
        items: items.map(i => ({
          productId:         i.productId,
          title:             i.title,
          quantity:          i.quantity,
          selectedParameter: i.selectedParameter,
          price:             i.price,
        })),
        status: 'new',
      });
      clearCart();
      setSuccess(true);
    } catch (err) {
      alert('Помилка оформлення замовлення: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) return (
    <div className="section">
      <div className="container" style={{ textAlign: 'center', maxWidth: 500, margin: '0 auto' }}>
        <div style={{ fontSize: 72, marginBottom: 20 }}>✅</div>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 12 }}>{t('cart.orderSuccess')}</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 32, fontSize: 16 }}>{t('cart.orderSuccessDesc')}</p>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/')}>
          {t('cart.goShopping')}
        </button>
      </div>
    </div>
  );

  if (items.length === 0) return (
    <div className="section">
      <div className="container" style={{ textAlign: 'center', maxWidth: 500, margin: '0 auto' }}>
        <div style={{ fontSize: 72, marginBottom: 20 }}>🛒</div>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 12 }}>{t('cart.empty')}</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>{t('cart.emptyDesc')}</p>
        <Link to="/" className="btn btn-primary btn-lg">{t('cart.goShopping')}</Link>
      </div>
    </div>
  );

  const inputRow = (label, key, type = 'text', placeholder = '', required = false) => (
    <div className="form-group">
      <label className="label">{label}{required && <span style={{ color: 'var(--danger)' }}> *</span>}</label>
      <input
        className="input"
        type={type}
        placeholder={placeholder}
        value={form[key]}
        onChange={e => setField(key, e.target.value)}
        style={errors[key] ? { borderColor: 'var(--danger)' } : {}}
      />
      {errors[key] && <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--danger)' }}>{errors[key]}</p>}
    </div>
  );

  return (
    <div className="section">
      <div className="container">
        <h1 className="page-title">{t('cart.title')}</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32, alignItems: 'start' }}>
          {/* Cart items */}
          <div>
            <div className="table-wrapper" style={{ marginBottom: 24 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{t('cart.item')}</th>
                    <th>{t('cart.param')}</th>
                    <th style={{ textAlign: 'center' }}>{t('cart.qty')}</th>
                    <th style={{ textAlign: 'right' }}>{t('cart.unitPrice')}</th>
                    <th style={{ textAlign: 'right' }}>{t('cart.total')}</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, i) => (
                    <tr key={i}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          {item.imageUrl && (
                            <img src={item.imageUrl} alt={item.title} style={{ width: 48, height: 40, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)' }} />
                          )}
                          <span style={{ fontWeight: 600, fontSize: 14 }}>{item.title}</span>
                        </div>
                      </td>
                      <td>
                        {item.selectedParameter
                          ? <span className="badge badge-blue">{item.selectedParameter}</span>
                          : <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>—</span>
                        }
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
                          <button className="btn-icon" style={{ width: 28, height: 28 }} onClick={() => updateQuantity(item.productId, item.selectedParameter, item.quantity - 1)}>−</button>
                          <span style={{ fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{item.quantity}</span>
                          <button className="btn-icon" style={{ width: 28, height: 28 }} onClick={() => updateQuantity(item.productId, item.selectedParameter, item.quantity + 1)}>+</button>
                        </div>
                      </td>
                      <td style={{ textAlign: 'right', fontSize: 14 }}>{Number(item.price).toLocaleString('uk-UA')} ₴</td>
                      <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--accent)' }}>{(item.price * item.quantity).toLocaleString('uk-UA')} ₴</td>
                      <td>
                        <button className="btn-icon" onClick={() => removeItem(item.productId, item.selectedParameter)} style={{ color: 'var(--danger)', borderColor: 'transparent' }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Customer form */}
            <div className="card" style={{ padding: 24 }}>
              <h2 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700 }}>{t('cart.customerInfo')}</h2>
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
                  {inputRow(t('cart.name'),  'name',  'text', t('cart.namePlaceholder'),    true)}
                  {inputRow(t('cart.phone'), 'phone', 'tel',  t('cart.phonePlaceholder'),   true)}
                </div>
                {inputRow(t('cart.email'),   'email',   'email', t('cart.emailPlaceholder'),   true)}
                {inputRow(t('cart.address'), 'address', 'text',  t('cart.addressPlaceholder'), true)}
                <div className="form-group">
                  <label className="label">{t('cart.comment')}</label>
                  <textarea className="input" rows={3} placeholder={t('cart.commentPlaceholder')} value={form.comment} onChange={e => setField('comment', e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary btn-lg" disabled={submitting} style={{ width: '100%', marginTop: 8 }}>
                  {submitting ? '...' : t('cart.confirmOrder')}
                </button>
              </form>
            </div>
          </div>

          {/* Order summary */}
          <div className="card" style={{ padding: 24, position: 'sticky', top: 80 }}>
            <h2 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700 }}>{t('cart.orderTotal')}</h2>
            {items.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
                <span style={{ color: 'var(--text-secondary)', flex: 1, marginRight: 12 }}>
                  {item.title} {item.selectedParameter && `(${item.selectedParameter})`} ×{item.quantity}
                </span>
                <span style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{(item.price * item.quantity).toLocaleString('uk-UA')} ₴</span>
              </div>
            ))}
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, fontSize: 16 }}>{t('cart.orderTotal')}</span>
              <span style={{ fontWeight: 900, fontSize: 22, color: 'var(--accent)' }}>
                {totalPrice.toLocaleString('uk-UA')} ₴
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
