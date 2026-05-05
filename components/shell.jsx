// === Shell — header, footer, page chrome ===

// — Logo: 篆刻風朱印 (vermilion seal stamp)
// Real Japanese characters drawn with the loaded serif font, knockout-white
// on a vermilion square, with subtle aging/grain — reads cleanly as 静室.
function LogoTenkoku({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="静室" style={{ display: "block" }}>
      <defs>
        <linearGradient id="seal-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A0322C" />
          <stop offset="55%" stopColor="#8E2A22" />
          <stop offset="100%" stopColor="#7A241D" />
        </linearGradient>
        <filter id="seal-grain" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="5" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="seal-erode">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2" />
          <feDisplacementMap in="SourceGraphic" scale="1.2" />
        </filter>
      </defs>

      {/* base + inner border (落款印) */}
      <rect x="3" y="3" width="94" height="94" rx="2" fill="url(#seal-fill)" />
      <rect x="3" y="3" width="94" height="94" rx="2" fill="#000" opacity="0.06" />
      <rect x="7" y="7" width="86" height="86" rx="1" fill="none" stroke="#FFF6EC" strokeOpacity="0.92" strokeWidth="1.8" />

      {/* center hairline divider */}
      <line x1="50" y1="14" x2="50" y2="86" stroke="#FFF6EC" strokeOpacity="0.45" strokeWidth="0.6" />

      {/* 静 — left column */}
      <text
        x="28.5" y="56"
        textAnchor="middle"
        fontFamily='"Noto Serif JP", "Hiragino Mincho ProN", serif'
        fontWeight="600"
        fontSize="38"
        fill="#FFF6EC"
        style={{ letterSpacing: 0 }}
      >静</text>

      {/* 室 — right column */}
      <text
        x="71.5" y="56"
        textAnchor="middle"
        fontFamily='"Noto Serif JP", "Hiragino Mincho ProN", serif'
        fontWeight="600"
        fontSize="38"
        fill="#FFF6EC"
      >室</text>

      {/* aged corner chips */}
      <rect x="3" y="3" width="6" height="6" fill="#000" opacity="0.20" />
      <rect x="91" y="91" width="6" height="6" fill="#000" opacity="0.16" />
      <rect x="3" y="91" width="3" height="3" fill="#000" opacity="0.10" />
      <rect x="91" y="3" width="2" height="4" fill="#000" opacity="0.12" />

      {/* grain texture overlay */}
      <rect x="3" y="3" width="94" height="94" rx="2" filter="url(#seal-grain)" opacity="0.55" />
    </svg>
  );
}

// — Logo: 細線明朝 (hairline mincho with rules)
function LogoMincho() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "0 4px" }}>
      <div style={{
        fontFamily: "var(--serif-en)", fontStyle: "italic",
        fontSize: 8.5, letterSpacing: "0.42em",
        color: "var(--gold-2)", paddingLeft: "0.42em",
        marginBottom: 6
      }}>SEISHITSU</div>
      <div style={{ width: 28, height: 1, background: "var(--gold-2)", opacity: 0.7 }} />
      <div style={{
        fontFamily: "var(--serif-jp)", fontWeight: 300,
        fontSize: 17, lineHeight: 1.05, color: "var(--gold-1)",
        writingMode: "vertical-rl", textOrientation: "upright",
        padding: "8px 0", letterSpacing: "0.04em"
      }}>静室</div>
      <div style={{ width: 28, height: 1, background: "var(--gold-2)", opacity: 0.7 }} />
    </div>
  );
}

function Header({ route, navigate, scrolled, tweaks = {} }) {
  const variant = tweaks.logo || "tenkoku";
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const close = () => setDrawerOpen(false);
  const go = (r) => { navigate(r); close(); };

  // Lock body scroll while drawer open
  React.useEffect(() => {
    if (drawerOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prev; };
    }
  }, [drawerOpen]);

  const drawer = (
    <React.Fragment>
      <div
        className={"mobile-drawer-backdrop" + (drawerOpen ? " open" : "")}
        onClick={close}
        aria-hidden={!drawerOpen}
      />
      <aside
        className={"mobile-drawer" + (drawerOpen ? " open" : "")}
        role="dialog"
        aria-modal="true"
        aria-hidden={!drawerOpen}
      >
        <div className="mobile-drawer-head">
          <div className="serif-en" style={{ color: "var(--gold-2)", letterSpacing: "0.3em", fontSize: 12 }}>SEISHITSU</div>
          <button className="drawer-close" aria-label="close" onClick={close}>×</button>
        </div>
        <nav className="mobile-nav">
          <a className={route.name === "search" ? "active" : ""} onClick={() => go({ name: "search" })}>店舗を探す<span>→</span></a>
          <a className={route.name === "columns" ? "active" : ""} onClick={() => go({ name: "columns" })}>コラム<span>→</span></a>
          <a onClick={close}>会員特典<span>→</span></a>
          <a className={route.name === "operator" ? "active" : ""} onClick={() => go({ name: "operator" })}>掲載案内<span>→</span></a>
          <a onClick={() => go({ name: "mypage" })}>マイページ<span>→</span></a>
          <a onClick={close}>ログイン<span>→</span></a>
        </nav>
        <div className="mobile-drawer-foot">
          <button className="btn btn-foil drawer-cta" onClick={() => go({ name: "search" })}>予約する　→</button>
        </div>
      </aside>
    </React.Fragment>
  );

  return (
    <React.Fragment>
    <header className={"site-header" + (scrolled ? " scrolled" : "")}>
      <div className={"logo logo-" + variant} onClick={() => navigate({ name: "home" })}>
        {variant === "tenkoku" ? (
          <>
            <LogoTenkoku size={44} />
            <div className="logo-rule" />
            <div className="logo-en-block">
              <span className="logo-en-main">SEISHITSU</span>
              <span className="logo-en-sub">個 室 サ ウ ナ ・ 撰</span>
            </div>
          </>
        ) : (
          <LogoMincho />
        )}
      </div>
      <nav className="nav">
        <a className={route.name === "search" ? "active" : ""} onClick={() => navigate({ name: "search" })}>店舗を探す</a>
        <a className={route.name === "columns" ? "active" : ""} onClick={() => navigate({ name: "columns" })}>コラム</a>
        <a>会員特典</a>
        <a className={route.name === "operator" ? "active" : ""} onClick={() => navigate({ name: "operator" })}>掲載案内</a>
      </nav>
      <div className="header-actions">
        <a className="login">ログイン</a>
        <button className="btn btn-primary header-cta" onClick={() => navigate({ name: "search" })}>予約する</button>
      </div>
      <button
        className={"hamburger" + (drawerOpen ? " is-open" : "")}
        aria-label="menu"
        aria-expanded={drawerOpen}
        onClick={() => setDrawerOpen(v => !v)}
      >
        <span /><span /><span />
      </button>
    </header>
    {ReactDOM.createPortal(drawer, document.body)}
    </React.Fragment>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-operator-cta">
        <div className="cta-text">
          <div className="kicker" style={{ marginBottom: 14 }}>FOR OPERATORS</div>
          <h3>上質な顧客に、選ばれる場所へ。</h3>
          <p>静室は、目利きされた個室サウナのみを掲載するポータルです。</p>
        </div>
        <button className="btn btn-ghost btn-arrow" onClick={() => navigate({ name: "operator" })}>掲載のご案内を見る</button>
      </div>

      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo-mark" style={{ height: 60, fontSize: 26 }}>静室</div>
            <p>「ととのいの質」を最上位に置く、完全個室サウナのためのポータル。料金や数ではなく、目利きされた一室を。</p>
          </div>
          <div className="footer-col">
            <h4>Discover</h4>
            <ul>
              <li><a>店舗を探す</a></li>
              <li><a>特集テーマ</a></li>
              <li><a>新着の個室</a></li>
              <li><a>ギフト券</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Read</h4>
            <ul>
              <li><a>ととのいの作法</a></li>
              <li><a>サウナ文化</a></li>
              <li><a>店舗特集</a></li>
              <li><a>健康と科学</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>About</h4>
            <ul>
              <li><a>運営会社</a></li>
              <li><a>掲載のご案内</a></li>
              <li><a>利用規約</a></li>
              <li><a>プライバシー</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© 2026 SEISHITSU INC. ALL RIGHTS RESERVED.</div>
          <div style={{ display: "flex", gap: 24 }}>
            <span>JAPAN</span>
            <span>JPY</span>
            <span>日本語</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SteamLayer() {
  return (
    <div className="steam-layer">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="puff" style={{
          width: 220 + i * 80,
          height: 220 + i * 80,
          left: `${10 + i * 14}%`,
          animationDelay: `${i * 3}s`,
          animationDuration: `${16 + i * 2}s`
        }} />
      ))}
    </div>
  );
}

function PhotoFrame({ tag, src, children, className = "", style = {} }) {
  const merged = src
    ? { backgroundImage: `url(${src})`, ...style }
    : style;
  return (
    <div className={`photo ${className}`} style={merged}>
      {tag && <div className="photo-tag">{tag}</div>}
      {children}
    </div>
  );
}

function StarRow({ value, size = 12, gold = true }) {
  const v = Math.round(value * 2) / 2;
  return (
    <span style={{ display: "inline-flex", gap: 2, color: gold ? "var(--gold-1)" : "var(--text-dim)", fontSize: size }}>
      {[1,2,3,4,5].map(i => (
        <span key={i}>{v >= i ? "★" : v >= i - 0.5 ? "☆" : "☆"}</span>
      ))}
    </span>
  );
}

Object.assign(window, { Header, Footer, SteamLayer, PhotoFrame, StarRow });
