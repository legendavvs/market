import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const ARTICLES = [
  {
    id: 'generators',
    emoji: '⚡',
    titleUk: 'Дизельні та газові генератори',
    titleEn: 'Diesel & Gas Generators',
    shortUk: 'Основне резервне джерело живлення для промислових об\'єктів.',
    shortEn: 'Primary backup power source for industrial facilities.',
    contentUk: `Дизельні генератори — надійні та економічні пристрої для виробництва електроенергії. Вони широко використовуються в промисловості, будівництві та на об'єктах критичної інфраструктури.

**Переваги дизельних генераторів:**
— Висока надійність та тривалий ресурс роботи
— Економічна ефективність при постійному навантаженні
— Швидкий запуск та вихід на робочий режим
— Широкий діапазон потужностей: від 5 до 5000 кВт

**Газові генератори** використовують природний газ або пропан, що робить їх більш екологічними. Вони ідеальні для безперервної роботи на об'єктах з централізованим газопостачанням.

Під час вибору генератора необхідно враховувати:
— Пікове та середнє навантаження
— Необхідний час автономної роботи
— Умови експлуатації (температурний режим, вологість)
— Вимоги до якості електроенергії`,
    contentEn: `Diesel generators are reliable and cost-effective devices for electricity production. They are widely used in industry, construction, and critical infrastructure facilities.

**Advantages of diesel generators:**
— High reliability and long service life
— Cost-effectiveness under continuous load
— Fast start and reaching operating mode
— Wide power range: from 5 to 5000 kW

**Gas generators** use natural gas or propane, making them more eco-friendly. They are ideal for continuous operation at facilities with centralized gas supply.

When choosing a generator, consider:
— Peak and average load
— Required autonomous operation time
— Operating conditions (temperature, humidity)
— Power quality requirements`,
  },
  {
    id: 'ups',
    emoji: '🔋',
    titleUk: 'Джерела безперебійного живлення (ДБЖ)',
    titleEn: 'Uninterruptible Power Supplies (UPS)',
    shortUk: 'Забезпечують миттєвий захист обладнання при збоях мережі.',
    shortEn: 'Provide instant equipment protection during grid failures.',
    contentUk: `Джерела безперебійного живлення (ДБЖ) захищають підключене обладнання від стрибків напруги, перебоїв та повних відключень живлення.

**Типи ДБЖ:**
— **Off-line (резервні)** — найпростіший тип, перемикається при відключенні мережі
— **Line-interactive** — стабілізує напругу, захищає від коливань
— **On-line (подвійне перетворення)** — забезпечує ідеально стабільну синусоїду, використовується для серверів та медичного обладнання

**Параметри вибору:**
— Потужність (ВА та Вт)
— Час автономної роботи
— Тип акумулятора (AGM, Gel, LiFePO4)
— Зовнішній фактор форми (настільний, стоячий, стійковий)`,
    contentEn: `Uninterruptible Power Supplies (UPS) protect connected equipment from voltage surges, interruptions, and complete power outages.

**Types of UPS:**
— **Off-line (Standby)** — simplest type, switches when mains fails
— **Line-interactive** — stabilizes voltage, protects from fluctuations
— **On-line (Double conversion)** — provides perfectly stable sine wave, used for servers and medical equipment

**Selection parameters:**
— Power (VA and W)
— Backup runtime
— Battery type (AGM, Gel, LiFePO4)
— Form factor (desktop, tower, rack-mount)`,
  },
  {
    id: 'ats',
    emoji: '🔄',
    titleUk: 'Автоматичне введення резерву (АВР)',
    titleEn: 'Automatic Transfer Switch (ATS)',
    shortUk: 'Автоматично перемикає живлення між основним та резервним джерелом.',
    shortEn: 'Automatically switches power between primary and backup sources.',
    contentUk: `Системи автоматичного введення резерву (АВР) забезпечують безперервність електропостачання шляхом автоматичного перемикання навантаження між основним та резервним джерелом живлення.

**Принцип роботи:**
1. Постійний моніторинг основного живлення
2. При зникненні або відхиленні параметрів — сигнал на запуск резервного генератора
3. Після стабілізації — перемикання навантаження на резерв
4. Після відновлення основного — повернення та зупинка генератора

**Застосування:** заводи, лікарні, дата-центри, торгові центри, житлові комплекси.`,
    contentEn: `Automatic Transfer Switch (ATS) systems ensure continuous power supply by automatically switching load between primary and backup power sources.

**Operating principle:**
1. Continuous monitoring of primary power
2. On failure or parameter deviation — signal to start backup generator
3. After stabilization — switch load to backup
4. On mains restoration — switch back and stop generator

**Applications:** factories, hospitals, data centers, shopping centers, residential complexes.`,
  },
  {
    id: 'transformers',
    emoji: '⚙️',
    titleUk: 'Трансформатори та перетворювачі',
    titleEn: 'Transformers & Converters',
    shortUk: 'Підвищення, зниження та перетворення напруги для промислових потреб.',
    shortEn: 'Step-up, step-down and conversion of voltage for industrial needs.',
    contentUk: `Силові трансформатори є ключовим елементом будь-якої електростанції, забезпечуючи передачу та розподіл електроенергії.

**Типи трансформаторів:**
— **Силові** (100 кВА – 100 МВА) — для підстанцій та живлення промислових об'єктів
— **Розподільчі** — для зниження напруги до споживчого рівня
— **Сухі** — для внутрішнього встановлення, пожежобезпечні
— **Масляні** — для зовнішнього встановлення, вища потужність

**Інвертори та перетворювачі частоти** дозволяють регулювати швидкість електродвигунів та стабілізувати напругу в мережі.`,
    contentEn: `Power transformers are a key element of any power station, providing transmission and distribution of electrical energy.

**Types of transformers:**
— **Power** (100 kVA – 100 MVA) — for substations and industrial power supply
— **Distribution** — for reducing voltage to consumer level
— **Dry-type** — for indoor installation, fire safe
— **Oil-filled** — for outdoor installation, higher power

**Inverters and frequency converters** allow regulating electric motor speed and stabilizing grid voltage.`,
  },
  {
    id: 'panels',
    emoji: '🗄️',
    titleUk: 'Розподільчі щити та панелі',
    titleEn: 'Distribution Boards & Panels',
    shortUk: 'Комутаційне обладнання для розподілу та захисту електромереж.',
    shortEn: 'Switching equipment for power distribution and protection.',
    contentUk: `Розподільчі щити та панелі керування є центральним елементом системи електропостачання об'єкта.

**Склад розподільчого щита:**
— Автоматичні вимикачі (автомати) — захист від КЗ та перевантаження
— ПЗВ та диференційні автомати — захист від витоку струму
— Лічильники електроенергії
— Шини нульового проводу та захисного заземлення
— Контактори та реле

**Вимоги до вибору:**
Ступінь захисту IP (IP65 для вулиці, IP31 для приміщень), номінальний струм, кількість вхідних/вихідних ліній.`,
    contentEn: `Distribution boards and control panels are the central element of the facility's power supply system.

**Distribution board composition:**
— Circuit breakers — protection against short circuits and overloads
— RCDs and differential breakers — leakage current protection
— Energy meters
— Neutral and protective earth busbars
— Contactors and relays

**Selection requirements:**
IP protection rating (IP65 for outdoor, IP31 for indoor), rated current, number of input/output lines.`,
  },
];

export default function Info() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.slice(0, 2);
  const [open, setOpen] = useState(null);

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0b1120 0%, #1e293b 60%, #172554 100%)', padding: '64px 0' }}>
        <div className="container">
          <h1 style={{ margin: '0 0 16px', fontSize: 'clamp(26px, 5vw, 42px)', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em' }}>
            {t('info.title')}
          </h1>
          <p style={{ margin: 0, fontSize: 17, color: '#94a3b8', maxWidth: 540, lineHeight: 1.7 }}>
            {t('info.intro')}
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="section">
        <div className="container">
          <h2 style={{ margin: '0 0 28px', fontSize: 24, fontWeight: 800 }}>{t('info.categories')}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {ARTICLES.map(article => {
              const title   = lang === 'en' ? article.titleEn   : article.titleUk;
              const short   = lang === 'en' ? article.shortEn   : article.shortUk;
              const content = lang === 'en' ? article.contentEn : article.contentUk;
              const isOpen  = open === article.id;

              return (
                <div key={article.id} className="card" style={{ overflow: 'hidden' }}>
                  {/* Header */}
                  <button
                    onClick={() => setOpen(isOpen ? null : article.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      padding: '20px 24px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'inherit',
                    }}
                  >
                    <span style={{ fontSize: 36, flexShrink: 0 }}>{article.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ margin: '0 0 4px', fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>{title}</h3>
                      <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)' }}>{short}</p>
                    </div>
                    <span style={{
                      fontSize: 20,
                      color: 'var(--text-muted)',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      flexShrink: 0,
                    }}>▾</span>
                  </button>

                  {/* Content */}
                  {isOpen && (
                    <div style={{
                      padding: '0 24px 24px 76px',
                      borderTop: '1px solid var(--border)',
                      animation: 'fadeIn 0.25s ease',
                    }}>
                      <div style={{ paddingTop: 20 }}>
                        {content.split('\n').map((line, i) => {
                          if (line.startsWith('**') && line.endsWith('**')) {
                            return <p key={i} style={{ margin: '16px 0 6px', fontWeight: 700, color: 'var(--text-primary)', fontSize: 15 }}>{line.replace(/\*\*/g, '')}</p>;
                          }
                          if (line.startsWith('— **')) {
                            const match = line.match(/— \*\*(.+?)\*\*(.+)/);
                            if (match) return (
                              <p key={i} style={{ margin: '4px 0', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                — <strong style={{ color: 'var(--text-primary)' }}>{match[1]}</strong>{match[2]}
                              </p>
                            );
                          }
                          if (line.startsWith('—')) {
                            return <p key={i} style={{ margin: '4px 0', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{line}</p>;
                          }
                          if (line.match(/^\d\./)) {
                            return <p key={i} style={{ margin: '4px 0', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{line}</p>;
                          }
                          if (!line.trim()) return <div key={i} style={{ height: 8 }} />;
                          return <p key={i} style={{ margin: '8px 0', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{line}</p>;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
