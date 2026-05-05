// === Home page ===

function Hero({ tweaks, navigate }) {
  const layout = tweaks.heroLayout;

  return (
    <section className="hero" style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
      {/* Background photo */}
      <div className="photo" style={{ position: "absolute", inset: 0, borderRadius: 0, backgroundImage: `url(${window.HERO_IMG})` }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 60%, rgba(40,30,20,0.5), rgba(0,0,0,0.85) 80%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,10,10,0.6) 0%, transparent 30%, transparent 60%, rgba(10,10,10,0.95) 100%)" }} />
      </div>

      {tweaks.steam && <SteamLayer />}

      <div className="grain" style={{ position: "absolute", inset: 0 }} />

      {/* Vertical side text */}
      <div style={{ position: "absolute", left: 40, top: "20vh", color: "var(--text-faint)", fontFamily: "var(--serif-jp)", fontSize: 13, letterSpacing: "0.4em" }}>
        <div className="vert" style={{ height: "44vh" }}>目利きされた、個室のみ</div>
      </div>
      <div style={{ position: "absolute", right: 40, top: "22vh", color: "var(--gold-2)", fontFamily: "var(--serif-en)", fontStyle: "italic", fontSize: 13, letterSpacing: "0.3em" }}>
        <div className="vert" style={{ height: "40vh" }}>EST. 2026 — TOKYO · KYOTO · KAMAKURA</div>
      </div>

      {/* Center content */}
      {layout === "centered" && (
        <div className="hero-content hero-centered" style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", textAlign: "center", padding: "120px 24px 80px" }}>
          <div className="kicker" style={{ marginBottom: 36 }}>PRIVATE SAUNA · CURATED</div>

          <div style={{ display: "flex", alignItems: "center", gap: 28, marginBottom: 14 }}>
            <div className="hairline-gold hero-rule" style={{ width: 60 }} />
            <h1 className="serif-jp hero-h1" style={{ fontSize: 92, fontWeight: 200, letterSpacing: "0.18em", lineHeight: 1.1 }}>
              ととのう、
            </h1>
          </div>
          <h1 className="serif-jp hero-h1 hero-h1-2" style={{ fontSize: 92, fontWeight: 200, letterSpacing: "0.18em", lineHeight: 1.1, marginLeft: 100 }}>
            ひととき<span style={{ color: "var(--gold-2)" }}>。</span>
          </h1>

          <div className="serif-en hero-sub" style={{ fontSize: 22, color: "var(--text-dim)", marginTop: 30, letterSpacing: "0.25em" }}>
            A quiet hour. A private heat.
          </div>

          <div className="hero-ctas" style={{ display: "flex", gap: 16, marginTop: 64 }}>
            <button className="btn btn-foil" onClick={() => navigate({ name: "search" })}>予約する　→</button>
            <button className="btn btn-ghost" onClick={() => navigate({ name: "search" })}>店舗を探す</button>
          </div>
        </div>
      )}

      {layout === "asymmetric" && (
        <div className="hero-content hero-asymmetric" style={{ position: "relative", zIndex: 2, minHeight: "100vh", padding: "180px 120px 80px", display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 60, alignItems: "flex-start" }}>
            <div className="vert serif-jp hero-vert" style={{ fontSize: 72, fontWeight: 200, letterSpacing: "0.3em", height: "60vh", color: "var(--text)" }}>
              ととのう、ひととき<span style={{ color: "var(--gold-2)" }}>。</span>
            </div>
            <div style={{ marginTop: "30vh" }}>
              <div className="kicker" style={{ marginBottom: 20 }}>SEISHITSU</div>
              <div className="serif-en hero-sub" style={{ fontSize: 28, color: "var(--text-dim)", letterSpacing: "0.25em", lineHeight: 1.5 }}>A quiet hour.<br />A private heat.</div>
              <div className="hero-ctas" style={{ display: "flex", gap: 16, marginTop: 48 }}>
                <button className="btn btn-foil" onClick={() => navigate({ name: "search" })}>予約する　→</button>
                <button className="btn btn-ghost" onClick={() => navigate({ name: "search" })}>店舗を探す</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {layout === "minimal" && (
        <div className="hero-content hero-minimal" style={{ position: "relative", zIndex: 2, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center" }}>
            <div className="logo-mark hero-mini-mark" style={{ writingMode: "vertical-rl", height: 200, margin: "0 auto", fontSize: 40, color: "var(--gold-1)", letterSpacing: "0.6em", border: "none" }}>静室</div>
            <div className="serif-en" style={{ fontSize: 18, color: "var(--text-dim)", marginTop: 30, letterSpacing: "0.4em" }}>SEISHITSU</div>
            <div className="hero-ctas" style={{ marginTop: 60 }}>
              <button className="btn btn-foil" onClick={() => navigate({ name: "search" })}>予約する　→</button>
            </div>
          </div>
        </div>
      )}

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, color: "var(--text-faint)" }}>
        <div className="mono">SCROLL</div>
        <div style={{ width: 1, height: 40, background: "linear-gradient(180deg, var(--gold-2), transparent)" }} />
      </div>
    </section>
  );
}

function SearchBar({ navigate }) {
  return (
    <section className="searchbar-wrap" style={{ position: "relative", marginTop: -60, zIndex: 5, padding: "0 var(--gutter)" }}>
      <div className="searchbar" style={{ maxWidth: 1100, margin: "0 auto", background: "rgba(15,15,15,0.92)", border: "1px solid var(--line-strong)", padding: "10px 14px", display: "grid", gridTemplateColumns: "1.6fr 1px 1.4fr 1px 1fr 1px auto", alignItems: "center", gap: 0, backdropFilter: "blur(12px)" }}>
        <div className="sb-cell" style={{ padding: "16px 24px" }}>
          <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 6 }}>AREA / エリア</div>
          <div style={{ fontSize: 14 }}>東京 · 麻布／銀座／中目黒</div>
        </div>
        <div className="sb-divider" style={{ width: 1, height: 50, background: "var(--line)" }} />
        <div className="sb-cell" style={{ padding: "16px 24px" }}>
          <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 6 }}>DATE / 日付</div>
          <div style={{ fontSize: 14 }}>2026.05.12 木曜 — 18:00</div>
        </div>
        <div className="sb-divider" style={{ width: 1, height: 50, background: "var(--line)" }} />
        <div className="sb-cell" style={{ padding: "16px 24px" }}>
          <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 6 }}>GUESTS / 人数</div>
          <div style={{ fontSize: 14 }}>2名</div>
        </div>
        <div className="sb-divider" style={{ width: 1, height: 50, background: "var(--line)" }} />
        <button className="btn btn-foil sb-btn" style={{ margin: 8, padding: "16px 28px" }} onClick={() => navigate({ name: "search" })}>空室を探す　→</button>
      </div>
    </section>
  );
}

function FeaturesSection({ navigate }) {
  return (
    <section className="section section-features" style={{ padding: "180px 0 0" }}>
      <div className="container">
        <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 24 }}>CURATED THEMES</div>
            <h2 className="section-title">特集の個室<span className="en">Selected by Seishitsu Editors</span></h2>
          </div>
          <a style={{ color: "var(--gold-2)", fontSize: 13, letterSpacing: "0.18em" }}>すべて見る　→</a>
        </div>

        <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28 }}>
          {FEATURES.map((f, i) => (
            <div key={f.id} style={{ cursor: "pointer" }} onClick={() => navigate({ name: "search" })}>
              <PhotoFrame src={f.img} style={{ aspectRatio: "3/4" }}>
                <div style={{ position: "absolute", top: 14, right: 14, color: "var(--gold-1)" }} className="serif-en">— 0{i+1}</div>
                <div style={{ position: "absolute", bottom: 50, left: 20, right: 20 }}>
                  <div className="serif-en" style={{ fontSize: 12, color: "var(--gold-2)", marginBottom: 4 }}>{f.titleEn}</div>
                </div>
              </PhotoFrame>
              <div style={{ paddingTop: 18 }}>
                <div className="serif-jp" style={{ fontSize: 22, fontWeight: 300, letterSpacing: "0.1em", marginBottom: 8 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.7 }}>{f.blurb}</div>
                <div style={{ marginTop: 14, fontSize: 11, color: "var(--gold-2)", letterSpacing: "0.2em" }}>{f.count} ROOMS</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PopularSection({ navigate }) {
  return (
    <section className="section section-popular" style={{ padding: "160px 0 0", position: "relative" }}>
      <div className="container">
        <div className="section-head section-head-popular" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, marginBottom: 60, alignItems: "flex-end" }}>
          <div>
            <div className="kicker" style={{ marginBottom: 24 }}>POPULAR</div>
            <h2 className="section-title">人気の個室<span className="en">Most Reserved This Season</span></h2>
          </div>
          <div className="section-head-aside" style={{ borderLeft: "1px solid var(--line)", paddingLeft: 40, color: "var(--text-dim)", fontSize: 13, lineHeight: 2 }}>
            完全個室、目利きの行き届いた六室。料金順ではなく、編集部が実際に通う場所を。
          </div>
        </div>

        <div className="stores-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {STORES.map((s, i) => (
            <StoreCard key={s.id} store={s} index={i} navigate={navigate} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StoreCard({ store, index, navigate, favs, toggleFav }) {
  const [localFav, setLocalFav] = React.useState(false);
  const isFav = favs ? favs.has(store.id) : localFav;
  const onFav = (e) => {
    e.stopPropagation();
    if (toggleFav) toggleFav(store.id);
    else setLocalFav(v => !v);
  };
  return (
    <article style={{ cursor: "pointer", transition: "transform 300ms" }} onClick={() => navigate({ name: "detail", id: store.id })}>
      <PhotoFrame src={store.img} style={{ aspectRatio: "4/5" }}>
        {index !== undefined && <div style={{ position: "absolute", top: 16, left: 16, fontFamily: "var(--serif-en)", fontStyle: "italic", color: "var(--gold-1)", fontSize: 14 }}>— {String(index+1).padStart(2, "0")}</div>}
        <button onClick={onFav} aria-label="favorite" style={{ position: "absolute", top: 14, right: 14, width: 36, height: 36, border: "1px solid var(--line-strong)", borderRadius: "50%", background: "rgba(10,10,10,0.6)", color: isFav ? "var(--gold-1)" : "var(--text-dim)", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)" }}>
          {isFav ? "♥" : "♡"}
        </button>
      </PhotoFrame>
      <div style={{ paddingTop: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
          <div className="mono" style={{ color: "var(--gold-2)" }}>{store.area}</div>
          <div style={{ fontSize: 12, color: "var(--text-dim)" }}><StarRow value={store.rating} /> <span style={{ marginLeft: 6 }}>{store.rating}</span></div>
        </div>
        <h3 className="serif-jp" style={{ fontSize: 24, fontWeight: 300, letterSpacing: "0.08em", marginBottom: 10 }}>{store.name}</h3>
        <div style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.7, marginBottom: 16 }}>{store.blurb}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--line)", paddingTop: 14 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {store.tags.slice(0, 2).map(t => <span key={t} style={{ fontSize: 11, color: "var(--text-dim)", padding: "3px 10px", border: "1px solid var(--line)" }}>{t}</span>)}
          </div>
          <div className="serif-en" style={{ color: "var(--gold-1)", fontSize: 16 }}>¥{store.minPrice.toLocaleString()}〜</div>
        </div>
      </div>
    </article>
  );
}

function ColumnsSection() {
  return (
    <section className="section section-columns" style={{ padding: "160px 0 0", position: "relative" }}>
      <div className="container">
        <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 24 }}>JOURNAL</div>
            <h2 className="section-title">ととのいの読みもの<span className="en">Notes on the Ritual</span></h2>
          </div>
          <a style={{ color: "var(--gold-2)", fontSize: 13, letterSpacing: "0.18em" }}>すべての記事　→</a>
        </div>

        <div className="columns-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }}>
          {COLUMNS.map((c, i) => (
            <article key={c.id} style={{ cursor: "pointer" }}>
              <PhotoFrame src={c.img} style={{ aspectRatio: "5/3", marginBottom: 20 }} />
              <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 10 }}>{c.category} · {c.read}</div>
              <h3 className="serif-jp" style={{ fontSize: 22, fontWeight: 300, letterSpacing: "0.06em", lineHeight: 1.5, marginBottom: 12 }}>{c.title}</h3>
              <div className="serif-en" style={{ fontSize: 14, color: "var(--text-dim)" }}>{c.titleEn}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section className="section section-philosophy" style={{ padding: "200px 0 80px", position: "relative" }}>
      <div className="container" style={{ maxWidth: 1100 }}>
        <div className="philosophy-grid" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, alignItems: "center" }}>
          <div className="vert serif-jp" style={{ fontSize: 32, fontWeight: 200, letterSpacing: "0.4em", height: 360, margin: "0 auto", color: "var(--gold-1)" }}>
            選ばれた、一室を。
          </div>
          <div>
            <div className="kicker" style={{ marginBottom: 28 }}>PHILOSOPHY</div>
            <p className="serif-jp" style={{ fontSize: 19, fontWeight: 300, lineHeight: 2.2, letterSpacing: "0.06em", color: "var(--text)", marginBottom: 28 }}>
              静室は、量を競わない。<br />
              編集部が実際に通い、所作と熱の質、室の鎮まりを確かめた個室のみを掲載しています。
            </p>
            <p style={{ fontSize: 14, color: "var(--text-dim)", lineHeight: 2, marginBottom: 36 }}>
              価格や数で選ばれない。<br />
              ととのいの深さで、選ばれてゆく場所を。
            </p>
            <div className="serif-en" style={{ color: "var(--gold-2)", fontStyle: "italic", fontSize: 18, letterSpacing: "0.1em" }}>
              — Seishitsu Editorial
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage({ tweaks, navigate }) {
  return (
    <div className="page-enter">
      <Hero tweaks={tweaks} navigate={navigate} />
      <SearchBar navigate={navigate} />
      <FeaturesSection navigate={navigate} />
      <PopularSection navigate={navigate} />
      <PhilosophySection />
      <ColumnsSection />
    </div>
  );
}

Object.assign(window, { HomePage, StoreCard });
