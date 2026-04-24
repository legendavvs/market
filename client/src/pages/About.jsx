import { useTranslation } from 'react-i18next';

const REASONS = [
  { icon: '🏆', key: 'reason1' },
  { icon: '📋', key: 'reason2' },
  { icon: '🛠', key: 'reason3' },
  { icon: '✅', key: 'reason4' },
];

const CONTACTS = [
  { icon: '📞', labelKey: 'phone',     valueKey: 'phoneValue' },
  { icon: '✉️', labelKey: 'email',     valueKey: 'emailValue' },
  { icon: '📍', labelKey: 'address',   valueKey: 'addressValue' },
  { icon: '🕐', labelKey: 'workHours', valueKey: 'workHoursValue' },
];

export default function About() {
  const { t } = useTranslation();

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0b1120 0%, #1e293b 60%, #172554 100%)',
        padding: '72px 0',
      }}>
        <div className="container">
          <h1 style={{ margin: 0, fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', marginBottom: 16 }}>
            {t('about.title')}
          </h1>
          <p style={{ margin: 0, fontSize: 18, color: '#94a3b8', maxWidth: 560, lineHeight: 1.7 }}>
            {t('about.description')}
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
            <div>
              <span style={{ display: 'inline-block', background: 'var(--accent-light)', color: 'var(--accent)', borderRadius: 6, padding: '4px 12px', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                {t('about.mission')}
              </span>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 16, letterSpacing: '-0.02em' }}>
                {t('about.missionText')}
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0 }}>
                {t('about.description')}
              </p>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {[
                { number: '10+',  label: 'Років досвіду' },
                { number: '500+', label: 'Проектів' },
                { number: '100%', label: 'Гарантія якості' },
                { number: '24/7', label: 'Підтримка' },
              ].map((stat, i) => (
                <div key={i} className="card" style={{ padding: '24px', textAlign: 'center' }}>
                  <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--accent)', marginBottom: 6 }}>{stat.number}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section style={{ background: 'var(--bg-secondary)', padding: '56px 0' }}>
        <div className="container">
          <h2 style={{ margin: '0 0 32px', fontSize: 28, fontWeight: 800, textAlign: 'center' }}>
            {t('about.why')}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {REASONS.map(r => (
              <div key={r.key} className="card" style={{ padding: 24 }}>
                <div style={{ fontSize: 36, marginBottom: 14 }}>{r.icon}</div>
                <h3 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 700 }}>{t(`about.${r.key}Title`)}</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7 }}>{t(`about.${r.key}Text`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section className="section">
        <div className="container">
          <h2 style={{ margin: '0 0 32px', fontSize: 28, fontWeight: 800 }}>{t('about.contacts')}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {CONTACTS.map(c => (
              <div key={c.labelKey} className="card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <span style={{ fontSize: 28, flexShrink: 0 }}>{c.icon}</span>
                <div>
                  <p style={{ margin: '0 0 4px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {t(`about.${c.labelKey}`)}
                  </p>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>
                    {t(`about.${c.valueKey}`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
