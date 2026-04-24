import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../ui/ThemeToggle';
import LanguageToggle from '../ui/LanguageToggle';

export default function Header() {
  const { t } = useTranslation();
  const { totalItems } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/',      label: t('nav.home')  },
    { to: '/about', label: t('nav.about') },
    { to: '/info',  label: t('nav.info')  },
  ];

  const navLinkStyle = ({ isActive }) => ({
    textDecoration: 'none',
    fontSize: 14,
    fontWeight: 600,
    color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
    padding: '6px 12px',
    borderRadius: 8,
    background: isActive ? 'var(--accent-light)' : 'transparent',
    transition: 'all 0.2s ease',
  });

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--bg-card)',
      borderBottom: '1px solid var(--border)',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        height: 64,
        gap: 16,
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg, var(--accent), #60a5fa)',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {/* Lightning bolt icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
            <span style={{
              fontWeight: 800,
              fontSize: 17,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
            }}>
              Power<span style={{ color: 'var(--accent)' }}>Store</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 16 }} className="desktop-nav">
          {navLinks.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} style={navLinkStyle}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ flex: 1 }} />

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <LanguageToggle />
          <ThemeToggle />

          {/* Cart Button */}
          <button
            onClick={() => navigate('/cart')}
            className="btn-icon"
            aria-label={t('common.openCart')}
            style={{ position: 'relative' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {totalItems > 0 && (
              <span style={{
                position: 'absolute',
                top: -6,
                right: -6,
                background: 'var(--accent)',
                color: '#fff',
                borderRadius: '50%',
                width: 18,
                height: 18,
                fontSize: 11,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--bg-card)',
              }}>
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </button>

          {/* Admin Link */}
          {user ? (
            <NavLink to="/admin/dashboard" style={navLinkStyle}>
              {t('nav.admin')}
            </NavLink>
          ) : (
            <NavLink to="/admin" style={navLinkStyle}>
              {t('nav.admin')}
            </NavLink>
          )}

          {/* Mobile menu toggle */}
          <button
            className="btn-icon mobile-menu-btn"
            onClick={() => setMobileOpen(o => !o)}
            style={{ display: 'none' }}
            aria-label="Menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav style={{
          borderTop: '1px solid var(--border)',
          background: 'var(--bg-card)',
          padding: '12px 24px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}>
          {navLinks.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              style={navLinkStyle}
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
