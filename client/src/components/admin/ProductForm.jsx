import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const EMPTY_PRODUCT = {
  title: '',
  description: '',
  price: '',
  imageUrl: '',
  characteristics: [],
  parameters: [],
};

export default function ProductForm({ initial, onSave, onCancel, loading }) {
  const { t } = useTranslation();
  const [form, setForm] = useState(EMPTY_PRODUCT);

  useEffect(() => {
    if (initial) {
      setForm({
        ...EMPTY_PRODUCT,
        ...initial,
        characteristics: initial.characteristics || [],
        parameters:       initial.parameters       || [],
      });
    } else {
      setForm(EMPTY_PRODUCT);
    }
  }, [initial]);

  /* ── Field helpers ── */
  const set = (key, value) => setForm(f => ({ ...f, [key]: value }));

  /* Characteristics */
  const addChar   = () => set('characteristics', [...form.characteristics, { name: '', value: '' }]);
  const removeChar = (i) => set('characteristics', form.characteristics.filter((_, idx) => idx !== i));
  const updateChar = (i, key, value) => set('characteristics', form.characteristics.map((c, idx) => idx === i ? { ...c, [key]: value } : c));

  /* Parameters */
  const addParam    = () => set('parameters', [...form.parameters, '']);
  const removeParam = (i) => set('parameters', form.parameters.filter((_, idx) => idx !== i));
  const updateParam = (i, value) => set('parameters', form.parameters.map((p, idx) => idx === i ? value : p));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      price: Number(form.price),
      characteristics: form.characteristics.filter(c => c.name.trim()),
      parameters:       form.parameters.filter(p => p.trim()),
    });
  };

  const fieldStyle = {
    marginBottom: 16,
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Basic Fields */}
      <div style={fieldStyle}>
        <label className="label">{t('admin.title')} *</label>
        <input className="input" required value={form.title} onChange={e => set('title', e.target.value)} placeholder="Генератор дизельний 10 кВт" />
      </div>

      <div style={fieldStyle}>
        <label className="label">{t('admin.description')}</label>
        <textarea className="input" rows={3} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Детальний опис товару..." />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <label className="label">{t('admin.price')} *</label>
          <input className="input" type="number" required min="0" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} placeholder="15000" />
        </div>
        <div>
          <label className="label">{t('admin.imageUrl')}</label>
          <input className="input" type="url" value={form.imageUrl} onChange={e => set('imageUrl', e.target.value)} placeholder="https://..." />
        </div>
      </div>

      {/* Image preview */}
      {form.imageUrl && (
        <div style={{ marginBottom: 16 }}>
          <img src={form.imageUrl} alt="Preview" style={{ width: '100%', maxHeight: 160, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--border)' }} onError={e => e.currentTarget.style.display = 'none'} />
        </div>
      )}

      <div className="divider" />

      {/* Characteristics */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <label className="label" style={{ margin: 0 }}>{t('admin.characteristics')}</label>
          <button type="button" className="btn btn-outline btn-sm" onClick={addChar}>
            + {t('admin.addCharacteristic')}
          </button>
        </div>
        {form.characteristics.length === 0 && (
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', fontStyle: 'italic' }}>
            Характеристики не додано
          </p>
        )}
        {form.characteristics.map((c, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 8, marginBottom: 8 }}>
            <input
              className="input"
              value={c.name}
              onChange={e => updateChar(i, 'name', e.target.value)}
              placeholder={t('admin.charName')}
            />
            <input
              className="input"
              value={c.value}
              onChange={e => updateChar(i, 'value', e.target.value)}
              placeholder={t('admin.charValue')}
            />
            <button
              type="button"
              onClick={() => removeChar(i)}
              style={{
                background: 'none',
                border: '1px solid var(--border)',
                borderRadius: 6,
                color: 'var(--danger)',
                cursor: 'pointer',
                padding: '0 10px',
                fontSize: 16,
                transition: 'background 0.2s',
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="divider" />

      {/* Parameters */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <label className="label" style={{ margin: 0 }}>{t('admin.parameters')}</label>
          <button type="button" className="btn btn-outline btn-sm" onClick={addParam}>
            + {t('admin.addParameter')}
          </button>
        </div>
        <p style={{ margin: '0 0 8px', fontSize: 12, color: 'var(--text-muted)' }}>
          Якщо задані — покупець обов'язково обере один перед замовленням
        </p>
        {form.parameters.length === 0 && (
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', fontStyle: 'italic' }}>
            Параметри не задано
          </p>
        )}
        {form.parameters.map((p, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8, marginBottom: 8 }}>
            <input
              className="input"
              value={p}
              onChange={e => updateParam(i, e.target.value)}
              placeholder={`${t('admin.paramValue')} (напр. 10 кВт)`}
            />
            <button
              type="button"
              onClick={() => removeParam(i)}
              style={{
                background: 'none',
                border: '1px solid var(--border)',
                borderRadius: 6,
                color: 'var(--danger)',
                cursor: 'pointer',
                padding: '0 10px',
                fontSize: 16,
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
          {t('admin.cancel')}
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? '...' : t('admin.save')}
        </button>
      </div>
    </form>
  );
}
