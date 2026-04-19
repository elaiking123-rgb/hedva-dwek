// Hedva Dwek — Shared tokens + primitives
const { useState, useEffect, useRef } = React;

const T = {
  bg:           '#1A3D2B',
  bgRaised:     '#1E4530',
  bgSubtle:     '#162f21',
  gold:         '#C9A84C',
  goldLight:    '#E2C97E',
  goldDark:     '#8B6914',
  cream:        '#F5EDD8',
  border:       'rgba(201,168,76,0.25)',
  borderStrong: 'rgba(201,168,76,0.55)',
  borderHair:   'rgba(201,168,76,0.12)',
  textMuted:    'rgba(245,237,216,0.55)',
  serif:        "'Cormorant Garamond', Georgia, serif",
  sans:         "'Raleway', sans-serif",
  hebrew:       "'Frank Ruhl Libre', serif",
};

const goldGrad = 'linear-gradient(135deg, #C9A84C 0%, #E2C97E 40%, #C9A84C 70%, #8B6914 100%)';

function GoldRule({ width = '60px', style = {} }) {
  return <div style={{ width, height: 1, background: T.border, margin: '0 auto', ...style }} />;
}

function SectionLabel({ children, align = 'center' }) {
  return (
    <div style={{
      fontFamily: T.sans, fontSize: 10, fontWeight: 300,
      textTransform: 'uppercase', letterSpacing: '0.35em',
      color: 'rgba(201,168,76,0.5)', textAlign: align, marginBottom: 14,
    }}>{children}</div>
  );
}

function Btn({ children, variant = 'primary', onClick, type = 'button', style: ext = {} }) {
  const [hov, setHov] = useState(false);
  const isPrimary = variant === 'primary';
  return (
    <button type={type}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={onClick}
      style={{
        fontFamily: T.sans, fontSize: 10, fontWeight: 300,
        textTransform: 'uppercase', letterSpacing: '0.35em',
        padding: '14px 44px', borderRadius: 2, cursor: 'pointer',
        border: `1px solid ${hov ? T.goldLight : T.gold}`,
        background: isPrimary ? (hov ? T.goldLight : T.gold) : 'transparent',
        color: isPrimary ? T.bg : (hov ? T.goldLight : T.gold),
        transition: 'all 600ms ease', ...ext,
      }}>
      {children}
    </button>
  );
}

function Nav({ layout, onScrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { label: 'קולקציה', id: 'collection' },
    { label: 'אודות', id: 'about' },
    { label: 'צור קשר', id: 'contact' },
  ];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: layout === 'minimal' ? '24px 80px' : '28px 64px',
      background: scrolled ? 'rgba(26,61,43,0.96)' : 'rgba(26,61,43,0.6)',
      backdropFilter: 'blur(12px)',
      borderBottom: `1px solid ${scrolled ? T.borderHair : 'transparent'}`,
      transition: 'background 700ms ease, border-color 700ms ease',
    }}>
      <button onClick={() => onScrollTo('hero')} style={{
        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1,
      }}>
        <div style={{
          fontFamily: T.sans, fontSize: 16, fontWeight: 300,
          letterSpacing: '0.28em', textTransform: 'uppercase',
          backgroundImage: goldGrad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          lineHeight: 1,
        }}>HEDVA DWEK.</div>
        <div style={{
          fontFamily: T.sans, fontSize: 7.5, fontWeight: 300,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'rgba(201,168,76,0.55)', lineHeight: 1,
        }}>DIAMONDS &amp; JEWELRY</div>
      </button>
      <div style={{ display: 'flex', gap: 48 }}>
        {links.map(l => (
          <NavLink key={l.id} label={l.label} onClick={() => onScrollTo(l.id)} />
        ))}
      </div>
      <div style={{
        fontFamily: T.hebrew, fontSize: 13, fontWeight: 300,
        color: 'rgba(201,168,76,0.4)', direction: 'rtl', letterSpacing: '0.02em',
      }}>
        תכשיטים שנולדים מרגש
      </div>
    </nav>
  );
}

function NavLink({ label, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={onClick}
      style={{
        background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0',
        fontFamily: T.sans, fontSize: 10, fontWeight: 300,
        textTransform: 'uppercase', letterSpacing: '0.3em',
        color: hov ? T.goldLight : T.gold, transition: 'color 500ms ease',
      }}>
      {label}
    </button>
  );
}

Object.assign(window, { T, goldGrad, GoldRule, SectionLabel, Btn, Nav });
