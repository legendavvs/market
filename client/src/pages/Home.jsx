import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useFirestore } from '../hooks/useFirestore';
import ProductCard from '../components/ui/ProductCard';

export default function Home() {
  const { t } = useTranslation();
  const { data: products, loading, error } = useFirestore('products');
  const [search, setSearch] = useState('');
  const [sort, setSort]     = useState('default');

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case 'price_asc':  list.sort((a, b) => a.price - b.price); break;
      case 'price_desc': list.sort((a, b) => b.price - a.price); break;
      case 'name_asc':   list.sort((a, b) => a.title?.localeCompare(b.title, 'uk')); break;
      default: break;
    }
    return list;
  }, [products, search, sort]);

  return (
    <>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0b1120 0%, #1e293b 50%, #172554 100%)',
        padding: '64px 0',
        marginBottom: 0,
      }}>
        <div className="container">
          <div style={{ maxWidth: 640 }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(59,130,246,0.15)',
              border: '1px solid rgba(59,130,246,0.3)',
              borderRadius: 20,
              padding: '5px 14px',
              marginBottom: 20,
            }}>
              <span style={{ fontSize: 14, color: '#93c5fd', fontWeight: 600 }}>⚡ Промислове обладнання</span>
            </div>
            <h1 style={{
              margin: '0 0 16px',
              fontSize: 'clamp(28px, 5vw, 48px)',
              fontWeight: 900,
              color: '#fff',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
            }}>
              {t('home.title')}
            </h1>
            <p style={{ margin: '0 0 32px', fontSize: 17, color: '#94a3b8', lineHeight: 1.6 }}>
              {t('home.subtitle')}
            </p>

            {/* Search bar */}
            <div style={{ position: 'relative', maxWidth: 520 }}>
              <svg
                style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}
                width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                className="input"
                style={{ paddingLeft: 44, background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.15)', color: '#fff', backdropFilter: 'blur(8px)' }}
                placeholder={t('home.search')}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 24px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>
            {filtered.length} товар{filtered.length !== 1 ? 'ів' : ''}
          </span>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>{t('home.sortBy')}:</span>
            <select
              className="input"
              style={{ width: 'auto', padding: '6px 12px' }}
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="default">{t('home.sortDefault')}</option>
              <option value="price_asc">{t('home.sortPriceAsc')}</option>
              <option value="price_desc">{t('home.sortPriceDesc')}</option>
              <option value="name_asc">{t('home.sortNameAsc')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products */}
      <section className="section">
        <div className="container">
          {loading && (
            <div style={{ textAlign: 'center', padding: 60 }}>
              <div className="spinner" />
              <p style={{ marginTop: 16, color: 'var(--text-muted)' }}>{t('home.loading')}</p>
            </div>
          )}

          {error && (
            <div style={{ textAlign: 'center', padding: 60, color: 'var(--danger)' }}>
              <p style={{ fontWeight: 600 }}>{t('common.error')}: {error}</p>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Переконайтесь що Firebase налаштовано правильно</p>
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 80, color: 'var(--text-muted)' }}>
              <p style={{ fontSize: 48, margin: '0 0 16px' }}>🔍</p>
              <p style={{ margin: 0, fontWeight: 600, fontSize: 18 }}>{t('home.noProducts')}</p>
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="products-grid animate-fade-in">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
