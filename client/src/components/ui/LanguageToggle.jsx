import { useTranslation } from 'react-i18next';

const LANGS = [
  { code: 'uk', label: 'УКР' },
  { code: 'en', label: 'ENG' },
];

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const current  = i18n.language?.slice(0, 2);

  const toggle = () => {
    const next = current === 'uk' ? 'en' : 'uk';
    i18n.changeLanguage(next);
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        borderRadius: 8,
        padding: '2px',
        gap: 2,
      }}
    >
      {LANGS.map(lang => (
        <button
          key={lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          style={{
            padding: '5px 10px',
            borderRadius: 6,
            border: 'none',
            cursor: 'pointer',
            fontSize: 12,
            fontWeight: 700,
            fontFamily: 'inherit',
            letterSpacing: '0.05em',
            transition: 'all 0.2s ease',
            background: current === lang.code ? 'var(--accent)' : 'transparent',
            color:  current === lang.code ? '#fff' : 'var(--text-secondary)',
          }}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
