import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useFirestore } from '../hooks/useFirestore';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { id }   = useParams();
  const { t }    = useTranslation();
  const navigate = useNavigate();
  const { getById }  = useFirestore('products');
  const { addItem }  = useCart();

  const [product,  setProduct]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [selected, setSelected] = useState('');
  const [error,    setError]    = useState(null);
  const [added,    setAdded]    = useState(false);
  const [paramErr, setParamErr] = useState(false);

  useEffect(() => {
    getById(id)
      .then(setProduct)
      .catch(() => setError('Товар не знайдено'))
      .finally(() => setLoading(false));
  }, [id]);

  const hasParams  = product?.parameters?.length > 0;

  const handleAdd = () => {
    if (hasParams && !selected) { setParamErr(true); return; }
    setParamErr(false);
    addItem(product, 1, selected);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 80 }}>
      <div className="spinner" />
    </div>
  );

  if (error || !product) return (
    <div style={{ textAlign: 'center', padding: 80 }}>
      <p style={{ fontSize: 48, margin: '0 0 16px' }}>😕</p>
      <p style={{ fontWeight: 600, color: 'var(--text-secondary)', margin: '0 0 20px' }}>{error || 'Товар не знайдено'}</p>
      <button className="btn btn-primary" onClick={() => navigate('/')}>{t('product.back')}</button>
    </div>
  );

  return (
    <div className="section">
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, fontSize: 13, color: 'var(--text-muted)' }}>
          <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent)', fontSize: 13, padding: 0, fontFamily: 'inherit' }}>
            ← {t('product.back')}
          </button>
          <span>/</span>
          <span>{product.title}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
          {/* Image */}
          <div className="card animate-fade-in" style={{ overflow: 'hidden', aspectRatio: '4/3' }}>
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => e.currentTarget.src = 'https://via.placeholder.com/600x450?text=No+Image'}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', minHeight: 300 }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                </svg>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="animate-slide-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span className="badge badge-green">✓ {t('product.inStock')}</span>
            </div>

            <h1 style={{ margin: '0 0 8px', fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
              {product.title}
            </h1>

            {product.description && (
              <p style={{ margin: '0 0 20px', fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {product.description}
              </p>
            )}

            <div style={{ margin: '0 0 24px', fontSize: 32, fontWeight: 900, color: 'var(--accent)' }}>
              {Number(product.price).toLocaleString('uk-UA')} ₴
            </div>

            {/* Parameter selector */}
            {hasParams && (
              <div style={{ marginBottom: 24 }}>
                <label className="label" style={{ marginBottom: 10 }}>
                  {t('product.parameter')} <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {product.parameters.map(param => (
                    <button
                      key={param}
                      type="button"
                      onClick={() => { setSelected(param); setParamErr(false); }}
                      style={{
                        padding: '8px 18px',
                        borderRadius: 8,
                        border: `2px solid ${selected === param ? 'var(--accent)' : 'var(--border)'}`,
                        background: selected === param ? 'var(--accent-light)' : 'var(--bg-card)',
                        color: selected === param ? 'var(--accent)' : 'var(--text-primary)',
                        fontWeight: 600,
                        fontSize: 14,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        fontFamily: 'inherit',
                      }}
                    >
                      {param}
                    </button>
                  ))}
                </div>
                {paramErr && (
                  <p style={{ margin: '8px 0 0', fontSize: 13, color: 'var(--danger)' }}>
                    ⚠ {t('product.required')}
                  </p>
                )}
              </div>
            )}

            {/* Add to cart */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
              <button className="btn btn-primary btn-lg" onClick={handleAdd} style={{ flex: 1 }}>
                🛒 {t('product.addToCart')}
              </button>
            </div>

            {added && (
              <div style={{
                padding: '12px 16px',
                background: '#dcfce7',
                border: '1px solid #86efac',
                borderRadius: 8,
                color: '#15803d',
                fontWeight: 600,
                fontSize: 14,
                animation: 'fadeIn 0.3s ease',
              }}>
                ✓ {t('product.added')}
              </div>
            )}
          </div>
        </div>

        {/* Characteristics Table */}
        {product.characteristics && product.characteristics.length > 0 && (
          <div style={{ marginTop: 48 }}>
            <h2 style={{ margin: '0 0 20px', fontSize: 22, fontWeight: 800 }}>{t('product.characteristics')}</h2>
            <div className="table-wrapper">
              <table className="data-table">
                <tbody>
                  {product.characteristics.map((c, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 600, width: '40%', color: 'var(--text-secondary)' }}>{c.name}</td>
                      <td style={{ fontWeight: 500 }}>{c.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .product-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
