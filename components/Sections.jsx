// Hedva Dwek — All page sections
const { useState, useEffect, useRef } = React;

// ── Products data ────────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, label: 'אירוסין',
    title: 'טבעת סוליטר אגס',
    desc: 'זהב לבן 18K · יהלום VS1 1.2 קראט',
    detail: 'טבעת סוליטר בצורת אגס, מוגדרת בזהב לבן 18K מלוטש ביד. כל אבן נבחרת לפי עומק האור שלה — כל אחת שונה, כל אחת בלתי ניתנת להחלפה.',
    price: 'החל מ-₪18,000',
    img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80&fit=crop',
  },
  {
    id: 2, label: 'נישואין',
    title: 'טבעת נצח',
    desc: 'זהב צהוב · יהלומים בסגנון פאווה',
    detail: 'מעגל בלתי פוסק של יהלומים בזהב צהוב 18K. הסגנון פאווה מוגדר ביד, האבנות זורמות סביב הטבעת ללא הפסקה — ללא התחלה, ללא סוף.',
    price: 'החל מ-₪9,500',
    img: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80&fit=crop',
  },
  {
    id: 3, label: 'מיוחד',
    title: 'תליון אמרלד',
    desc: 'זהב ורוד 14K · אמרלד קולומביאני',
    detail: 'אמרלד קולומביאני עמוק, תלוי בזהב ורוד 14K. הגדרה מותאמת אישית המאפשרת לאבן לנשום — צבעה נראה מכל זווית.',
    price: 'מחיר אישי',
    img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80&fit=crop',
  },
  {
    id: 4, label: 'יומיומי',
    title: 'עגילי יהלום',
    desc: 'זהב לבן 18K · 0.4 קראט כל אחד',
    detail: 'יהלומים עגולים מבריקים בהגדרות זהב לבן 18K מינימליות. מעוצבים לשימוש יומיומי, מהבוקר עד הערב — ללא מאמץ, עמידים לאורך זמן.',
    price: 'החל מ-₪6,800',
    img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80&fit=crop',
  },
  {
    id: 5, label: 'אירוסין',
    title: 'טבעת הילה אובלית',
    desc: 'פלטינה · יהלום אובלי 1.4 קראט',
    detail: 'יהלום אובלי זוהר המוקף בהילה עדינה של אבנות קטנות יותר, מוגדר בפלטינה. ההילה מגבירה את האבן המרכזית מבלי להתחרות בה.',
    price: 'החל מ-₪24,000',
    img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80&fit=crop',
  },
  {
    id: 6, label: 'ייחודי',
    title: 'צמיד יובל',
    desc: 'זהב צהוב 18K · הגדרת ערוץ',
    detail: 'צמיד זהב צהוב 18K עדין עם יהלומים מוגדרים בערוץ לאורכו. עשוי לציין רגע שראוי להיות נלבש כל יום לאחריו.',
    price: 'מחיר אישי',
    img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80&fit=crop',
  },
];

const STEPS = [
  { num: '01', title: 'פגישה ראשונה', desc: 'יושבים יחד — על קפה, על רעיונות. את מספרת לי על מה שאת חולמת, ואני מקשיבה. ללא קטלוגים, ללא לחץ.' },
  { num: '02', title: 'העיצוב', desc: 'אני מציירת ביד, לאחר מכן מעדנת דיגיטלית. את רואה כל קו לפני שאבן אחת נוגעת.' },
  { num: '03', title: 'בחירת האבן', desc: 'יחד בוחרים את היהלום או האבן. אני מביאה רק את אלו שהרגשתי אליהם — את בוחרת את זו שמרגשת אותך.' },
  { num: '04', title: 'היצירה', desc: 'התכשיט נעשה ביד באטלייה שלנו בירושלים. לוקח את הזמן שלוקח — לעולם לא בחיפזון.' },
];

// ── Intersection fade hook ───────────────────────────────────────────────────
function useFadeIn(delay = 0) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 800ms ease ${delay}ms, transform 800ms ease ${delay}ms`,
  }];
}

// ── HERO ─────────────────────────────────────────────────────────────────────
function HeroSection({ layout, onScrollTo }) {
  const isEditorial = layout === 'editorial';
  const isMinimal   = layout === 'minimal';

  if (isEditorial) {
    return (
      <section id="hero" data-screen-label="Hero" style={{
        minHeight: '100vh', background: T.bg,
        display: 'flex', alignItems: 'center',
        padding: '0 80px', overflow: 'hidden', position: 'relative',
      }}>
        {/* Giant Hebrew background text */}
        <div style={{
          position: 'absolute', left: '5%', top: '50%',
          transform: 'translateY(-50%)',
          fontFamily: T.hebrew, fontSize: 'clamp(80px,14vw,200px)', fontWeight: 300,
          color: 'rgba(201,168,76,0.06)', direction: 'rtl',
          lineHeight: 1, pointerEvents: 'none', userSelect: 'none',
          letterSpacing: '-0.02em',
        }}>
          תכשיטים<br />שנולדים<br />מרגש
        </div>
        <div style={{ flex: 1, maxWidth: 640, paddingTop: 80, position: 'relative' }}>
          <SectionLabel align="left">Fine Jewelry · Jerusalem</SectionLabel>
          <h1 style={{
            fontFamily: T.serif, fontSize: 'clamp(52px,6.5vw,96px)',
            fontWeight: 300, letterSpacing: '0.1em', lineHeight: 1.05,
            backgroundImage: goldGrad, WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent', margin: '0 0 20px',
          }}>
            Hedva Dwek.
          </h1>
          <div style={{
            fontFamily: T.serif, fontSize: 22, fontStyle: 'italic', fontWeight: 300,
            color: T.cream, letterSpacing: '0.08em', lineHeight: 1.7, marginBottom: 48,
            maxWidth: 440,
          }}>
            Every ring holds a story.<br />Let's shape yours together.
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <Btn onClick={() => onScrollTo('collection')}>לקולקציה</Btn>
            <Btn variant="ghost" onClick={() => onScrollTo('contact')}>קבע פגישה</Btn>
          </div>
        </div>
        <div style={{
          position: 'absolute', right: 80, top: '50%', transform: 'translateY(-50%)',
          display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end',
        }}>
          <div style={{ fontFamily: T.hebrew, fontSize: 42, fontWeight: 300, color: T.gold, direction: 'rtl', lineHeight: 1.4 }}>
            תכשיטים<br />שנולדים מרגש
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 9, letterSpacing: '0.3em', color: 'rgba(201,168,76,0.4)', textTransform: 'uppercase', marginTop: 8 }}>
            Jewelry born from emotion
          </div>
        </div>
        <ScrollHint />
      </section>
    );
  }

  if (isMinimal) {
    return (
      <section id="hero" data-screen-label="Hero" style={{
        minHeight: '100vh', background: T.bgSubtle,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '140px 80px 80px', position: 'relative',
      }}>
        <div style={{
          fontFamily: T.hebrew, fontSize: 14, fontWeight: 300, letterSpacing: '0.08em',
          color: 'rgba(201,168,76,0.35)', direction: 'rtl', marginBottom: 32,
        }}>
          ירושלים · תכשיטים עדינים · עבודת יד
        </div>
        <h1 style={{
          fontFamily: T.serif, fontSize: 'clamp(56px,8vw,120px)',
          fontWeight: 300, letterSpacing: '0.18em', lineHeight: 0.95,
          backgroundImage: goldGrad, WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textAlign: 'center', margin: '0 0 48px',
        }}>
          Hedva Dwek.
        </h1>
        <div style={{ width: 1, height: 80, background: T.border, marginBottom: 48 }} />
        <div style={{
          fontFamily: T.serif, fontSize: 18, fontStyle: 'italic', fontWeight: 300,
          color: T.textMuted, letterSpacing: '0.1em', textAlign: 'center',
          lineHeight: 1.9, maxWidth: 480, marginBottom: 64,
        }}>
          Jewelry born from emotion.<br />Made by hand, in Jerusalem.
        </div>
        <div style={{ display: 'flex', gap: 20 }}>
          <Btn onClick={() => onScrollTo('collection')}>לקולקציה</Btn>
          <Btn variant="ghost" onClick={() => onScrollTo('contact')}>קבע פגישה</Btn>
        </div>
        <ScrollHint />
      </section>
    );
  }

  // Classic — matches brand identity card (image reference)
  return (
    <section id="hero" data-screen-label="Hero" style={{
      minHeight: '100vh', background: T.bg,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '120px 64px 80px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(10,26,16,0.65) 100%)',
      }} />

      {/* HD Monogram — exact brand style: D much taller than H, serif, gold gradient */}
      <div style={{ marginBottom: 20, position: 'relative', zIndex: 1 }}>
        <svg viewBox="0 0 310 230" width="220" height="220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="hg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%"   stopColor="#6B4F0E"/>
              <stop offset="18%"  stopColor="#C9A84C"/>
              <stop offset="42%"  stopColor="#F0DC9A"/>
              <stop offset="60%"  stopColor="#C9A84C"/>
              <stop offset="82%"  stopColor="#E8CC78"/>
              <stop offset="100%" stopColor="#7A5810"/>
            </linearGradient>
            <linearGradient id="hg2" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%"   stopColor="#7A5810"/>
              <stop offset="30%"  stopColor="#E2C97E"/>
              <stop offset="55%"  stopColor="#F5E4A8"/>
              <stop offset="75%"  stopColor="#C9A84C"/>
              <stop offset="100%" stopColor="#6B4F0E"/>
            </linearGradient>
          </defs>
          {/* H — smaller, bottom-aligned with D, serif style */}
          <text
            x="18" y="196"
            fontFamily="'Cormorant Garamond', 'EB Garamond', Georgia, serif"
            fontSize="148"
            fontWeight="600"
            fill="url(#hg)"
            letterSpacing="-2"
          >H</text>
          {/* D — larger, taller, overlapping slightly */}
          <text
            x="130" y="215"
            fontFamily="'Cormorant Garamond', 'EB Garamond', Georgia, serif"
            fontSize="196"
            fontWeight="600"
            fill="url(#hg2)"
            letterSpacing="-2"
          >D</text>
        </svg>
      </div>

      {/* HEDVA DWEK. — serif, wide tracking, gold gradient */}
      <div style={{
        fontFamily: T.serif, fontSize: 'clamp(22px,2.8vw,38px)', fontWeight: 400,
        letterSpacing: '0.42em', textTransform: 'uppercase',
        backgroundImage: goldGrad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        textAlign: 'center', margin: '0 0 10px', position: 'relative', zIndex: 1,
        textWrap: 'nowrap',
      }}>
        HEDVA DWEK.
      </div>

      {/* DIAMONDS & JEWELRY */}
      <div style={{
        fontFamily: T.serif, fontSize: 'clamp(11px,1.2vw,15px)', fontWeight: 400,
        letterSpacing: '0.32em', textTransform: 'uppercase',
        color: T.gold, textAlign: 'center', marginBottom: 10,
        position: 'relative', zIndex: 1,
      }}>
        DIAMONDS &amp; JEWELRY
      </div>

      {/* Hebrew tagline */}
      <div style={{
        fontFamily: T.hebrew, fontSize: 'clamp(17px,1.8vw,24px)', fontWeight: 400,
        color: T.gold, direction: 'rtl', textAlign: 'center',
        letterSpacing: '0.04em', marginBottom: 52,
        position: 'relative', zIndex: 1,
      }}>
        תכשיטי יוקרה בעיצוב אישי
      </div>

      <GoldRule width="48px" style={{ marginBottom: 48 }} />

      <div style={{ display: 'flex', gap: 24, position: 'relative', zIndex: 1 }}>
        <Btn onClick={() => onScrollTo('collection')}>לקולקציה</Btn>
        <Btn variant="ghost" onClick={() => onScrollTo('contact')}>קבע פגישה</Btn>
      </div>
      <ScrollHint />
    </section>
  );
}

function ScrollHint() {
  return (
    <div style={{
      position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)',
      fontFamily: T.sans, fontSize: 8, fontWeight: 300, letterSpacing: '0.4em',
      textTransform: 'uppercase', color: 'rgba(201,168,76,0.25)',
    }}>
      גלול
    </div>
  );
}

// ── PRODUCT CARD ─────────────────────────────────────────────────────────────
function ProductCard({ product, onClick, layout }) {
  const [hov, setHov] = useState(false);
  const isMinimal = layout === 'minimal';

  if (isMinimal) {
    return (
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        onClick={() => onClick(product)}
        style={{
          borderTop: `1px solid ${hov ? T.borderStrong : T.border}`,
          padding: '32px 0', cursor: 'pointer',
          transition: 'border-color 500ms ease',
        }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: T.hebrew, fontSize: 11, fontWeight: 300, letterSpacing: '0.04em', color: 'rgba(201,168,76,0.45)', marginBottom: 8, direction: 'rtl' }}>
              {product.label}
            </div>
            <div style={{ fontFamily: T.hebrew, fontSize: 20, fontWeight: 400, letterSpacing: '0.01em', color: hov ? T.goldLight : T.gold, transition: 'color 500ms ease', lineHeight: 1.3, marginBottom: 6, direction: 'rtl' }}>
              {product.title}
            </div>
            <div style={{ fontFamily: T.hebrew, fontSize: 13, fontWeight: 300, color: T.textMuted, letterSpacing: '0.01em', direction: 'rtl' }}>
              {product.desc}
            </div>
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 11, letterSpacing: '0.15em', color: T.gold, paddingTop: 24, paddingLeft: 24, whiteSpace: 'nowrap' }}>
            {product.price}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={() => onClick(product)}
      style={{
        background: T.bgRaised, border: `1px solid ${hov ? T.borderStrong : T.border}`,
        borderRadius: 2, cursor: 'pointer', transition: 'border-color 500ms ease', overflow: 'hidden',
      }}>
      <div style={{
        height: layout === 'editorial' ? 280 : 240,
        position: 'relative', overflow: 'hidden',
        borderBottom: `1px solid ${T.borderHair}`,
      }}>
        <img src={product.img} alt={product.title} style={{
          width: '100%', height: '100%', objectFit: 'cover',
          transform: hov ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 700ms ease',
          filter: 'brightness(0.88) saturate(0.9)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: hov ? 'rgba(26,61,43,0.15)' : 'rgba(14,30,20,0.28)',
          transition: 'background 600ms ease',
        }} />
      </div>
        <div style={{ padding: '20px 24px 24px', direction: 'rtl' }}>
        <div style={{ fontFamily: T.hebrew, fontSize: 11, fontWeight: 300, letterSpacing: '0.04em', color: 'rgba(201,168,76,0.45)', marginBottom: 6, direction: 'rtl' }}>
          {product.label}
        </div>
        <div style={{ fontFamily: T.hebrew, fontSize: 18, fontWeight: 400, letterSpacing: '0.01em', color: hov ? T.goldLight : T.gold, lineHeight: 1.3, marginBottom: 8, transition: 'color 500ms ease', direction: 'rtl' }}>
          {product.title}
        </div>
        <div style={{ fontFamily: T.hebrew, fontSize: 13, fontWeight: 300, color: T.textMuted, letterSpacing: '0.01em', lineHeight: 1.6, marginBottom: 14, direction: 'rtl' }}>
          {product.desc}
        </div>
        <div style={{ height: 1, background: T.borderHair, marginBottom: 14 }} />
        <div style={{ fontFamily: T.sans, fontSize: 10, fontWeight: 300, letterSpacing: '0.2em', color: hov ? T.goldLight : T.gold, transition: 'color 500ms ease' }}>
          {product.price}
        </div>
      </div>
    </div>
  );
}

// ── PRODUCT MODAL ─────────────────────────────────────────────────────────────
function ProductModal({ product, onClose, onContact }) {
  useEffect(() => {
    const fn = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 500,
      background: 'rgba(14,30,20,0.88)', backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: T.bg, border: `1px solid ${T.border}`, borderRadius: 2,
        maxWidth: 880, width: '100%', display: 'flex', overflow: 'hidden',
        maxHeight: '90vh',
      }}>
        {/* Image */}
        <div style={{
          flex: '0 0 400px', position: 'relative', overflow: 'hidden',
          borderRight: `1px solid ${T.borderHair}`,
        }}>
          <img src={product.img} alt={product.title} style={{
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.85) saturate(0.9)',
          }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(14,30,20,0.2)' }} />
        </div>
        {/* Content */}
        <div style={{ flex: 1, padding: '48px 48px 48px', overflowY: 'auto' }}>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            fontFamily: T.hebrew, fontSize: 13, fontWeight: 300,
            letterSpacing: '0.02em',
            color: 'rgba(201,168,76,0.35)', marginBottom: 40, display: 'block',
          }}>→ סגור</button>
          <SectionLabel align="left">{product.label}</SectionLabel>
          <div style={{ fontFamily: T.hebrew, fontSize: 34, fontWeight: 300, letterSpacing: '0.03em', color: T.gold, lineHeight: 1.2, marginBottom: 4, direction: 'rtl' }}>
            {product.title}
          </div>
          <div style={{ fontFamily: T.hebrew, fontSize: 16, fontWeight: 300, color: 'rgba(201,168,76,0.45)', direction: 'rtl', textAlign: 'right', marginBottom: 24, letterSpacing: '0.02em' }}>
            {product.titleHeb}
          </div>
          <GoldRule width="40px" style={{ margin: '0 0 24px' }} />
          <p style={{ fontFamily: T.serif, fontSize: 15, fontWeight: 300, color: T.cream, letterSpacing: '0.06em', lineHeight: 1.9, marginBottom: 24 }}>
            {product.detail}
          </p>
          <div style={{ fontFamily: T.serif, fontSize: 13, fontStyle: 'italic', color: T.textMuted, letterSpacing: '0.06em', marginBottom: 32 }}>
            {product.desc}
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 300, letterSpacing: '0.18em', color: T.goldLight, marginBottom: 40 }}>
            {product.price}
          </div>
          <Btn onClick={onContact}>התחל את העיצוב שלך</Btn>
        </div>
      </div>
    </div>
  );
}

// ── COLLECTION SECTION ───────────────────────────────────────────────────────
function CollectionSection({ layout, onContact }) {
  const [selected, setSelected] = useState(null);
  const [ref, fadeStyle] = useFadeIn(0);
  const isMinimal = layout === 'minimal';
  const isEditorial = layout === 'editorial';

  const gridStyle = isMinimal
    ? { maxWidth: 760, margin: '0 auto' }
    : isEditorial
    ? { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 28, maxWidth: 1100, margin: '0 auto' }
    : { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, maxWidth: 1100, margin: '0 auto' };

  return (
    <section id="collection" data-screen-label="Collection" style={{
      background: T.bg, padding: isMinimal ? '120px 80px 100px' : '120px 80px 100px',
      borderTop: `1px solid ${T.borderHair}`,
    }}>
      <div ref={ref} style={{ ...fadeStyle, textAlign: 'center', marginBottom: isMinimal ? 60 : 72 }}>
        <SectionLabel>הקולקציה</SectionLabel>
        <h2 style={{
          fontFamily: T.hebrew, fontSize: isMinimal ? 40 : 'clamp(32px,4vw,54px)', fontWeight: 300,
          letterSpacing: '0.04em', color: T.gold, lineHeight: 1.1, margin: '0 0 16px',
          direction: 'rtl',
        }}>
          כל תכשיט — ייחודי כמוך.
        </h2>
      </div>
      <div style={gridStyle}>
        {PRODUCTS.map((p, i) => (
          <FadeItem key={p.id} delay={i * 80}>
            <ProductCard product={p} onClick={setSelected} layout={layout} />
          </FadeItem>
        ))}
      </div>
      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} onContact={() => { setSelected(null); onContact(); }} />
      )}
    </section>
  );
}

function FadeItem({ children, delay }) {
  const [ref, style] = useFadeIn(delay);
  return <div ref={ref} style={style}>{children}</div>;
}

// ── ABOUT SECTION ────────────────────────────────────────────────────────────
function AboutSection({ layout }) {
  const [ref, fadeStyle] = useFadeIn(0);
  const isEditorial = layout === 'editorial';
  const isMinimal = layout === 'minimal';

  return (
    <section id="about" data-screen-label="About" style={{
      background: isMinimal ? T.bgSubtle : T.bgRaised,
      padding: '120px 80px 100px', borderTop: `1px solid ${T.borderHair}`,
    }}>
      {/* Intro */}
      <div ref={ref} style={{
        ...fadeStyle,
        maxWidth: isEditorial ? 900 : 680,
        margin: '0 auto 96px',
        textAlign: isEditorial ? 'left' : 'center',
        display: isEditorial ? 'flex' : 'block',
        gap: isEditorial ? 80 : 0,
        alignItems: isEditorial ? 'flex-start' : undefined,
      }}>
        {isEditorial ? (
          <>
            <div style={{ flex: 1 }}>
              <SectionLabel align="left">הסטודיו</SectionLabel>
              <h2 style={{ fontFamily: T.hebrew, fontSize: 'clamp(36px,4vw,56px)', fontWeight: 300, letterSpacing: '0.02em', color: T.gold, lineHeight: 1.15, margin: '0 0 28px', direction: 'rtl' }}>
                תכשיט מתחיל בסיפור.
              </h2>
              <GoldRule width="40px" style={{ margin: '0 0 28px' }} />
              <p style={{ fontFamily: T.hebrew, fontSize: 16, fontWeight: 300, color: T.cream, letterSpacing: '0.02em', lineHeight: 2, marginBottom: 16, direction: 'rtl', textAlign: 'right' }}>
                אני חדווה דווק — מעצבת, צורפת זהב והאדם שיעשה את התכשיטים שלך. כל טבעת, שרשרת וצמיד שיוצא מהאטלייה שלי נושא בתוכו משהו ממך.
              </p>
            </div>
            <div style={{ flex: '0 0 280px', paddingTop: 60 }}>
              <div style={{ fontFamily: T.hebrew, fontSize: 'clamp(22px,2.5vw,32px)', fontWeight: 300, color: T.gold, direction: 'rtl', textAlign: 'right', lineHeight: 1.6, letterSpacing: '0.02em' }}>
                "תכשיט טוב הוא כזה שאת שוכחת שאת עונדת — ועם זאת, הוא הדבר הראשון שאת מחפשת כל בוקר."
              </div>
              <div style={{ fontFamily: T.sans, fontSize: 8, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.35)', marginTop: 16, textAlign: 'right' }}>— Hedva Dwek.</div>
            </div>
          </>
        ) : (
          <>
            <SectionLabel>The Atelier</SectionLabel>
            <h2 style={{ fontFamily: T.serif, fontSize: 'clamp(36px,4vw,52px)', fontWeight: 300, letterSpacing: '0.1em', color: T.gold, lineHeight: 1.15, margin: '0 0 28px' }}>
              תכשיט מתחיל בסיפור.
            </h2>
            <GoldRule style={{ marginBottom: 28 }} />
            <p style={{ fontFamily: T.hebrew, fontSize: 17, fontWeight: 300, color: T.cream, letterSpacing: '0.02em', lineHeight: 2, marginBottom: 16, direction: 'rtl', textAlign: 'right' }}>
              אני חדווה דווק — מעצבת, צורפת זהב והאדם שיעשה את התכשיטים שלך. כל טבעת, שרשרת וצמיד שיוצא מהאטלייה שלי נושא בתוכו משהו ממך.
            </p>
            <p style={{ fontFamily: T.hebrew, fontSize: 16, fontWeight: 300, color: T.textMuted, letterSpacing: '0.02em', lineHeight: 2, direction: 'rtl', textAlign: 'right' }}>
              "תכשיט טוב הוא כזה שאת שוכחת שאת עונדת — ועם זאת, הוא הדבר הראשון שאת מחפשת כל בוקר."
            </p>
          </>
        )}
      </div>

      {/* Process steps */}
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <SectionLabel>התהליך</SectionLabel>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMinimal ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
          gap: isMinimal ? 40 : 0,
        }}>
          {STEPS.map((step, i) => (
            <FadeItem key={i} delay={i * 100}>
              <div style={{
                padding: isMinimal ? '32px 24px' : '40px 32px',
                borderTop: `1px solid ${T.border}`,
                borderLeft: (!isMinimal && i === 0) ? `1px solid ${T.border}` : (isMinimal ? `1px solid ${T.border}` : 'none'),
                borderRight: !isMinimal ? `1px solid ${T.border}` : 'none',
              }}>
                <div style={{ fontFamily: T.sans, fontSize: 24, fontWeight: 200, letterSpacing: '0.05em', color: 'rgba(201,168,76,0.3)', marginBottom: 20 }}>
                  {step.num}
                </div>
                <div style={{ fontFamily: T.hebrew, fontSize: 18, fontWeight: 400, letterSpacing: '0.01em', color: T.gold, marginBottom: 12, lineHeight: 1.3, direction: 'rtl' }}>
                  {step.title}
                </div>
                <div style={{ fontFamily: T.hebrew, fontSize: 13, fontWeight: 300, color: T.textMuted, letterSpacing: '0.01em', lineHeight: 1.9, direction: 'rtl', textAlign: 'right' }}>
                  {step.desc}
                </div>
              </div>
            </FadeItem>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CONTACT SECTION ───────────────────────────────────────────────────────────
function ContactSection({ layout }) {
  const [sent, setSent] = useState(false);
  const isMinimal = layout === 'minimal';
  const isEditorial = layout === 'editorial';

  return (
    <section id="contact" data-screen-label="Contact" style={{
      background: T.bg, padding: '120px 80px 100px', borderTop: `1px solid ${T.borderHair}`,
    }}>
      <div style={{
        maxWidth: 960, margin: '0 auto',
        display: 'flex', gap: isMinimal ? 80 : 120,
        flexDirection: isMinimal ? 'column' : 'row',
        alignItems: isMinimal ? 'center' : 'flex-start',
      }}>
        {/* Left text */}
        <FadeItem delay={0}>
          <div style={{ flex: '0 0 340px', textAlign: isMinimal ? 'center' : 'left' }}>
            <SectionLabel align={isMinimal ? 'center' : 'right'}>התחל כאן</SectionLabel>
            <h2 style={{
              fontFamily: T.hebrew, fontSize: 'clamp(32px,3.5vw,46px)', fontWeight: 300,
              letterSpacing: '0.02em', color: T.gold, lineHeight: 1.3, margin: '0 0 24px',
              direction: 'rtl', textAlign: isMinimal ? 'center' : 'right',
            }}>
              בואו ניצור משהו יחד.
            </h2>
            <GoldRule width="40px" style={{ margin: isMinimal ? '0 auto 28px' : '0 0 28px' }} />
            <p style={{ fontFamily: T.hebrew, fontSize: 15, fontWeight: 300, color: T.textMuted, letterSpacing: '0.02em', lineHeight: 2, marginBottom: 28, direction: 'rtl', textAlign: isMinimal ? 'center' : 'right' }}>
              כל תכשיט מתחיל בשיחה. ספרי לי קצת על מה שאת דומיימת — או פשוט שלחי שלום.
            </p>
            <div style={{ fontFamily: T.hebrew, fontSize: 16, fontWeight: 300, color: 'rgba(201,168,76,0.45)', direction: 'rtl', textAlign: isMinimal ? 'center' : 'right', letterSpacing: '0.02em', lineHeight: 1.7 }}>
              כל תכשיט מתחיל בשיחה.
            </div>
          </div>
        </FadeItem>

        {/* Form */}
        <FadeItem delay={120}>
          <div style={{ flex: isMinimal ? 'none' : '0 0 460px', width: isMinimal ? '100%' : 'auto', maxWidth: isMinimal ? 500 : 'none' }}>
            {sent ? (
              <div style={{ paddingTop: 40, textAlign: 'center' }}>
                <img src="assets/logo-hd-monogram.svg" width={64} height={64} style={{ opacity: 0.35, marginBottom: 28 }} alt="" />
                <div style={{ fontFamily: T.hebrew, fontSize: 26, fontWeight: 300, letterSpacing: '0.02em', color: T.gold, marginBottom: 12, direction: 'rtl' }}>
                  תודה רבה.
                </div>
                <div style={{ fontFamily: T.hebrew, fontSize: 15, fontWeight: 300, color: T.textMuted, letterSpacing: '0.02em', lineHeight: 1.9, marginBottom: 8, direction: 'rtl' }}>
                  אצור איתך קשר בקרוב.
                </div>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
                <FormField label="שמך" placeholder="שם מלא..." />
                <FormField label={'דוא"ל'} placeholder="your@email.com" type="email" />
                <FormField label="טלפון (ארצוני)" placeholder="+972..." />
                <FormField label="החזון שלך" placeholder="טבעת לאירוסין, מתנה לאמא שלי..." multiline />
                <div style={{ marginTop: 8 }}>
                  <Btn type="submit">שלח הודעה</Btn>
                </div>
              </form>
            )}
          </div>
        </FadeItem>
      </div>
    </section>
  );
}

function FormField({ label, placeholder, type = 'text', multiline = false }) {
  const [focus, setFocus] = useState(false);
  const [val, setVal] = useState('');
  const base = {
    background: 'transparent', border: 'none', outline: 'none',
    borderBottom: `1px solid ${focus ? T.gold : val ? 'rgba(201,168,76,0.35)' : T.border}`,
    color: T.cream, fontFamily: T.hebrew, fontSize: 15,
    letterSpacing: '0.02em', padding: '10px 0', width: '100%',
    transition: 'border-color 500ms ease', resize: 'none',
    direction: 'rtl', textAlign: 'right',
  };
  return (
    <div style={{ marginBottom: 32 }}>
      <label style={{
        display: 'block', fontFamily: T.hebrew, fontSize: 13, fontWeight: 300,
        letterSpacing: '0.02em', direction: 'rtl', textAlign: 'right',
        color: focus ? T.gold : 'rgba(201,168,76,0.55)', marginBottom: 8,
        transition: 'color 500ms ease',
      }}>{label}</label>
      {multiline
        ? <textarea rows={4} placeholder={placeholder} value={val} onChange={e => setVal(e.target.value)}
            onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} style={base} />
        : <input type={type} placeholder={placeholder} value={val} onChange={e => setVal(e.target.value)}
            onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} style={base} />
      }
    </div>
  );
}

// ── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{
      borderTop: `1px solid ${T.borderHair}`, padding: '48px 80px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: T.bgSubtle, flexWrap: 'wrap', gap: 24,
    }}>
      <div style={{
        fontFamily: T.serif, fontSize: 20, fontWeight: 300, letterSpacing: '0.12em',
        backgroundImage: goldGrad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
      }}>
        Hedva Dwek.
      </div>
      <div style={{ fontFamily: T.hebrew, fontSize: 13, fontWeight: 300,
        letterSpacing: '0.02em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.3)',
        textAlign: 'center', direction: 'rtl',
      }}>
        ירושלים · תכשיטים עדינים · עיצוב אישי<br />
        <span style={{ opacity: 0.6, fontSize: 11 }}>© 2026 Hedva Dwek.</span>
      </div>
      <div style={{
        fontFamily: T.hebrew, fontSize: 13, fontWeight: 300,
        color: 'rgba(201,168,76,0.35)', direction: 'rtl', letterSpacing: '0.02em',
        textAlign: 'right', lineHeight: 1.7,
      }}>
        עיצוב אישי · עבודת יד<br />
        <span style={{ fontSize: 11, opacity: 0.6 }}>ירושלים</span>
      </div>
    </footer>
  );
}

Object.assign(window, {
  HeroSection, CollectionSection, AboutSection,
  ContactSection, Footer, FadeItem, useFadeIn
});
