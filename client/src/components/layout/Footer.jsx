import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
      marginTop: 'auto',
    }}>
      <div className="container" style={{ padding: '32px 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 32,
          marginBottom: 32,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{
                width: 32,
                height: 32,
                background: 'linear-gradient(135deg, var(--accent), #60a5fa)',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </div>
              <span style={{ fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>
                Power<span style={{ color: 'var(--accent)' }}>Store</span>
              </span>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {t('about.subtitle')}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Навігація
            </h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { to: '/', label: t('nav.home') },
                { to: '/about', label: t('nav.about') },
                { to: '/info', label: t('nav.info') },
                { to: '/cart', label: t('nav.cart') },
              ].map(l => (
                <Link key={l.to} to={l.to} style={{
                  textDecoration: 'none',
                  fontSize: 13,
                  color: 'var(--text-secondary)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contacts */}
          <div>
            <h4 style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {t('about.contacts')}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { icon: '📞', text: t('about.phoneValue') },
                { icon: '✉️', text: t('about.emailValue') },
                { icon: '📍', text: t('about.addressValue') },
              ].map((item, i) => (
                <p key={i} style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', display: 'flex', gap: 6 }}>
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
        }}>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }}>
            © {year} PowerStore. Всі права захищені.
          </p>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }}>
            {t('about.workHoursValue')}
          </p>
        </div>
      </div>
    </footer>
  );
}
