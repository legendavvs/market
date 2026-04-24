import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product }) {
  const { t } = useTranslation();
  const { addItem } = useCart();

  const hasParams = product.parameters && product.parameters.length > 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (hasParams) return; // must go to product page to select param
    addItem(product, 1, '');
  };

  return (
    <Link
      to={`/product/${product.id}`}
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <article
        className="card"
        style={{
          overflow: 'hidden',
          cursor: 'pointer',
          transition: 'transform 0.25s ease, box-shadow 0.25s ease',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = '';
          e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        }}
      >
        {/* Image */}
        <div style={{
          width: '100%',
          aspectRatio: '16/10',
          overflow: 'hidden',
          background: 'var(--bg-elevated)',
          position: 'relative',
        }}>
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.4s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
              onMouseLeave={e => e.currentTarget.style.transform = ''}
              onError={e => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted)',
            }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
          )}

          {/* Badge if has params */}
          {hasParams && (
            <span
              className="badge badge-blue"
              style={{ position: 'absolute', top: 10, right: 10 }}
            >
              {product.parameters.length} варіацій
            </span>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h3 style={{
            margin: 0,
            fontSize: 15,
            fontWeight: 700,
            color: 'var(--text-primary)',
            lineHeight: 1.4,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {product.title}
          </h3>

          {product.description && (
            <p style={{
              margin: 0,
              fontSize: 13,
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              flex: 1,
            }}>
              {product.description}
            </p>
          )}

          {/* Footer row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 'auto',
            paddingTop: 8,
            borderTop: '1px solid var(--border)',
          }}>
            <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent)' }}>
              {Number(product.price).toLocaleString('uk-UA')} ₴
            </span>

            {!hasParams ? (
              <button
                className="btn btn-primary btn-sm"
                onClick={handleQuickAdd}
                title={t('product.addToCart')}
              >
                +
              </button>
            ) : (
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {t('product.selectParam')}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
