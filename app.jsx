// === App root ===

const { useState, useEffect, useMemo } = React;

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = useState({ name: "home" });
  const [scrolled, setScrolled] = useState(false);
  const [favs, setFavs] = useState(new Set());

  // Apply tweaks → CSS vars
  useEffect(() => {
    const r = document.documentElement;
    const tones = {
      antique: { g1: "#C9A975", g2: "#B89968", g3: "#8C7244" },
      foil:    { g1: "#E6C679", g2: "#C9A961", g3: "#9C7E48" },
      matte:   { g1: "#A89066", g2: "#8E7950", g3: "#6B5A3C" },
      bronze:  { g1: "#B0824D", g2: "#946E40", g3: "#6E5230" }
    };
    const t = tones[tweaks.goldTone] || tones.antique;
    r.style.setProperty("--gold-1", t.g1);
    r.style.setProperty("--gold-2", t.g2);
    r.style.setProperty("--gold-3", t.g3);
    r.style.setProperty("--gold-foil", `linear-gradient(135deg, ${t.g3} 0%, ${t.g1} 35%, ${t.g2} 50%, ${t.g1} 65%, ${t.g3} 100%)`);

    const blacks = {
      ink: { b0: "#0A0A0A", b1: "#0F0F0F", b2: "#141414" },
      deep: { b0: "#040404", b1: "#080808", b2: "#0C0C0C" },
      warm: { b0: "#100D0A", b1: "#15110D", b2: "#1A1611" }
    };
    const bb = blacks[tweaks.blackDepth] || blacks.ink;
    r.style.setProperty("--bg-0", bb.b0);
    r.style.setProperty("--bg-1", bb.b1);
    r.style.setProperty("--bg-2", bb.b2);

    r.style.setProperty("--steam-opacity", tweaks.steam ? "0.5" : "0");
  }, [tweaks]);

  // Scroll listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset scroll on route change
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [route]);

  const navigate = (r) => setRoute(r);
  const toggleFav = (id) => {
    setFavs(prev => { const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  };

  return (
    <>
      {tweaks.pattern !== "none" && (
        <div className={tweaks.pattern === "ichimatsu" ? "pattern-ichimatsu" : "pattern-seigaiha"}
          style={{ position: "fixed", inset: 0, zIndex: 1, opacity: 0.04, pointerEvents: "none" }} />
      )}
      <Header route={route} navigate={navigate} scrolled={scrolled} tweaks={tweaks} />

      <main key={route.name + (route.id || "")}>
        {route.name === "home" && <HomePage tweaks={tweaks} navigate={navigate} />}
        {route.name === "search" && <SearchPage navigate={navigate} favs={favs} toggleFav={toggleFav} />}
        {route.name === "detail" && <DetailPage storeId={route.id || STORES[0].id} tweaks={tweaks} navigate={navigate} favs={favs} toggleFav={toggleFav} />}
        {route.name === "booking" && <BookingPage storeId={route.id || STORES[0].id} navigate={navigate} />}
        {route.name === "operator" && <OperatorPage navigate={navigate} tweaks={tweaks} />}
        {route.name === "mypage" && <MyPage navigate={navigate} favs={favs} toggleFav={toggleFav} />}
        {route.name === "columns" && <ColumnsPage navigate={navigate} />}
      </main>

      <Footer navigate={navigate} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="ロゴ">
          <TweakRadio label="ロゴ" value={tweaks.logo} onChange={v => setTweak("logo", v)}
            options={[{ value: "tenkoku", label: "朱印" }, { value: "mincho", label: "明朝" }]} />
        </TweakSection>
        <TweakSection label="ヒーロー">
          <TweakRadio label="レイアウト" value={tweaks.heroLayout} onChange={v => setTweak("heroLayout", v)}
            options={[{ value: "centered", label: "中央" }, { value: "asymmetric", label: "縦組" }, { value: "minimal", label: "最小" }]} />
        </TweakSection>
        <TweakSection label="カラー">
          <TweakRadio label="金のトーン" value={tweaks.goldTone} onChange={v => setTweak("goldTone", v)}
            options={[{ value: "antique", label: "アンティーク" }, { value: "foil", label: "箔" }, { value: "matte", label: "マット" }, { value: "bronze", label: "ブロンズ" }]} />
          <TweakRadio label="黒の深さ" value={tweaks.blackDepth} onChange={v => setTweak("blackDepth", v)}
            options={[{ value: "ink", label: "墨" }, { value: "deep", label: "漆黒" }, { value: "warm", label: "暖墨" }]} />
        </TweakSection>
        <TweakSection label="装飾">
          <TweakToggle label="湯気アニメ" value={tweaks.steam} onChange={v => setTweak("steam", v)} />
          <TweakRadio label="和文様" value={tweaks.pattern} onChange={v => setTweak("pattern", v)}
            options={[{ value: "none", label: "無" }, { value: "ichimatsu", label: "市松" }, { value: "seigaiha", label: "青海波" }]} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

// === Search page (inline) ===

function SearchPage({ navigate, favs, toggleFav }) {
  const [view, setView] = useState("grid");
  const [filters, setFilters] = useState({
    region: new Set(),
    facilities: new Set(),
    priceMax: 20000,
    minRating: 4.0
  });
  const [sort, setSort] = useState("recommended");

  const toggle = (key, v) => setFilters(f => {
    const n = new Set(f[key]); if (n.has(v)) n.delete(v); else n.add(v);
    return { ...f, [key]: n };
  });

  const filtered = useMemo(() => {
    let list = STORES.filter(s => {
      if (filters.region.size && !filters.region.has(s.region)) return false;
      if (s.minPrice > filters.priceMax) return false;
      if (s.rating < filters.minRating) return false;
      if (filters.facilities.has("loyly") && !s.sauna.loyly) return false;
      if (filters.facilities.has("outdoor") && !s.sauna.outdoor) return false;
      return true;
    });
    if (sort === "rating") list = [...list].sort((a,b) => b.rating - a.rating);
    if (sort === "price") list = [...list].sort((a,b) => a.minPrice - b.minPrice);
    return list;
  }, [filters, sort]);

  const REGIONS = [
    { id: "tokyo-central", label: "東京 都心" },
    { id: "tokyo-west", label: "東京 城西" },
    { id: "kyoto", label: "京都" },
    { id: "kanagawa", label: "神奈川" }
  ];
  const FACS = [
    { id: "loyly", label: "ロウリュ" },
    { id: "outdoor", label: "外気浴" },
    { id: "private", label: "完全個室" },
    { id: "midnight", label: "深夜営業" }
  ];

  return (
    <div className="page-enter" style={{ paddingTop: 120 }}>
      <div className="container" style={{ paddingTop: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 14 }}>SEARCH</div>
            <h1 className="serif-jp" style={{ fontSize: 36, fontWeight: 300, letterSpacing: "0.1em" }}>店舗を探す</h1>
            <div style={{ color: "var(--text-dim)", fontSize: 13, marginTop: 8 }}>{filtered.length} 件の個室サウナが見つかりました</div>
          </div>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ display: "flex", border: "1px solid var(--line)" }}>
              <button onClick={() => setView("grid")} style={{ padding: "10px 18px", fontSize: 12, letterSpacing: "0.18em", color: view === "grid" ? "var(--gold-1)" : "var(--text-dim)", background: view === "grid" ? "rgba(201,169,117,0.08)" : "transparent" }}>GRID</button>
              <button onClick={() => setView("map")} style={{ padding: "10px 18px", fontSize: 12, letterSpacing: "0.18em", color: view === "map" ? "var(--gold-1)" : "var(--text-dim)", background: view === "map" ? "rgba(201,169,117,0.08)" : "transparent", borderLeft: "1px solid var(--line)" }}>MAP</button>
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{ background: "var(--bg-2)", color: "var(--text)", border: "1px solid var(--line)", padding: "10px 14px", fontSize: 12, letterSpacing: "0.1em" }}>
              <option value="recommended">おすすめ順</option>
              <option value="rating">評価順</option>
              <option value="price">料金順</option>
              <option value="new">新着順</option>
            </select>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 40 }}>
          <aside style={{ position: "sticky", top: 100, alignSelf: "flex-start" }}>
            <div style={{ borderTop: "1px solid var(--gold-2)", paddingTop: 20 }}>
              <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 14 }}>REGION — エリア</div>
              {REGIONS.map(r => (
                <label key={r.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", cursor: "pointer" }}>
                  <input type="checkbox" checked={filters.region.has(r.id)} onChange={() => toggle("region", r.id)}
                    style={{ accentColor: "var(--gold-2)" }} />
                  <span style={{ fontSize: 13, color: "var(--text-dim)" }}>{r.label}</span>
                </label>
              ))}
            </div>

            <div style={{ marginTop: 30, paddingTop: 20, borderTop: "1px solid var(--line)" }}>
              <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 14 }}>FACILITIES — 設備</div>
              {FACS.map(f => (
                <label key={f.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", cursor: "pointer" }}>
                  <input type="checkbox" checked={filters.facilities.has(f.id)} onChange={() => toggle("facilities", f.id)}
                    style={{ accentColor: "var(--gold-2)" }} />
                  <span style={{ fontSize: 13, color: "var(--text-dim)" }}>{f.label}</span>
                </label>
              ))}
            </div>

            <div style={{ marginTop: 30, paddingTop: 20, borderTop: "1px solid var(--line)" }}>
              <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 14 }}>PRICE — 上限料金</div>
              <input type="range" min="6000" max="25000" step="1000" value={filters.priceMax}
                onChange={e => setFilters(f => ({ ...f, priceMax: +e.target.value }))}
                style={{ width: "100%", accentColor: "var(--gold-2)" }} />
              <div className="serif-en" style={{ color: "var(--gold-1)", fontSize: 18, marginTop: 6 }}>¥{filters.priceMax.toLocaleString()} まで</div>
            </div>

            <div style={{ marginTop: 30, paddingTop: 20, borderTop: "1px solid var(--line)" }}>
              <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 14 }}>RATING — 最低評価</div>
              <div style={{ display: "flex", gap: 6 }}>
                {[4.0, 4.5, 4.8].map(v => (
                  <button key={v} onClick={() => setFilters(f => ({ ...f, minRating: v }))} style={{
                    flex: 1, padding: "10px 6px", border: "1px solid",
                    borderColor: filters.minRating === v ? "var(--gold-2)" : "var(--line)",
                    color: filters.minRating === v ? "var(--gold-1)" : "var(--text-dim)",
                    fontFamily: "var(--serif-en)", fontSize: 14
                  }}>{v}★+</button>
                ))}
              </div>
            </div>

            <button onClick={() => setFilters({ region: new Set(), facilities: new Set(), priceMax: 25000, minRating: 4.0 })}
              style={{ marginTop: 30, fontSize: 11, color: "var(--text-dim)", letterSpacing: "0.18em", padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
              絞り込みをクリア
            </button>
          </aside>

          <div>
            {view === "grid" ? (
              filtered.length === 0 ? (
                <div style={{ padding: 60, textAlign: "center", border: "1px solid var(--line)", color: "var(--text-dim)" }}>条件に合う店舗が見つかりませんでした。</div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 28 }}>
                  {filtered.map((s, i) => <StoreCard key={s.id} store={s} index={i} navigate={navigate} favs={favs} toggleFav={toggleFav} />)}
                </div>
              )
            ) : (
              <PhotoFrame variant="v1" mono="[ map view ]" style={{ aspectRatio: "16/11", minHeight: 600 }}>
                <div style={{ position: "absolute", inset: 0, opacity: 0.4, backgroundImage: "linear-gradient(rgba(201,169,117,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,117,0.08) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
                {filtered.map((s, i) => (
                  <div key={s.id} onClick={() => navigate({ name: "detail", id: s.id })} style={{
                    position: "absolute",
                    left: `${15 + (i * 13) % 70}%`,
                    top: `${20 + (i * 17) % 60}%`,
                    cursor: "pointer"
                  }}>
                    <div style={{ width: 14, height: 14, borderRadius: "50%", background: "var(--gold-1)", boxShadow: "0 0 0 6px rgba(201,169,117,0.18)" }} />
                    <div style={{ marginTop: 8, padding: "8px 12px", background: "rgba(10,10,10,0.92)", border: "1px solid var(--line-strong)", whiteSpace: "nowrap" }}>
                      <div className="serif-jp" style={{ fontSize: 13 }}>{s.name}</div>
                      <div className="serif-en" style={{ fontSize: 11, color: "var(--gold-1)" }}>¥{s.minPrice.toLocaleString()}〜</div>
                    </div>
                  </div>
                ))}
              </PhotoFrame>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// === MyPage (light) ===

function MyPage({ navigate, favs, toggleFav }) {
  const [tab, setTab] = useState("dashboard");
  const favStores = STORES.filter(s => favs.has(s.id));
  return (
    <div className="page-enter" style={{ paddingTop: 120 }}>
      <div className="container">
        <div className="kicker" style={{ marginBottom: 14 }}>MY ACCOUNT</div>
        <h1 className="serif-jp" style={{ fontSize: 36, fontWeight: 300, letterSpacing: "0.1em", marginBottom: 36 }}>山田 太郎 様</h1>
        <div style={{ display: "flex", gap: 28, borderBottom: "1px solid var(--line)", marginBottom: 40 }}>
          {[
            ["dashboard", "ダッシュボード"],
            ["bookings", "予約履歴"],
            ["favs", `お気に入り (${favStores.length})`],
            ["settings", "アカウント設定"]
          ].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              padding: "16px 0", fontSize: 13, letterSpacing: "0.15em",
              color: tab === id ? "var(--gold-1)" : "var(--text-dim)",
              borderBottom: "2px solid", borderColor: tab === id ? "var(--gold-2)" : "transparent",
              marginBottom: -1
            }}>{label}</button>
          ))}
        </div>

        {tab === "dashboard" && (
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 40 }}>
            <div>
              <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 18 }}>UPCOMING — 今後の予約</div>
              <div style={{ border: "1px solid var(--line-strong)", padding: 32, background: "linear-gradient(180deg, rgba(201,169,117,0.04), transparent)" }}>
                <div style={{ display: "flex", gap: 24 }}>
                  <PhotoFrame variant="v2" style={{ width: 140, height: 100, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 6 }}>2026.05.15 · 18:00</div>
                    <h3 className="serif-jp" style={{ fontSize: 22, fontWeight: 300, letterSpacing: "0.08em" }}>白露 — 銀座</h3>
                    <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 6 }}>百二十分 — 二名 · ¥14,800</div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <button className="btn btn-ghost" style={{ fontSize: 11 }}>詳細</button>
                    <button className="btn btn-ghost" style={{ fontSize: 11, color: "#C46A6A", borderColor: "rgba(196,106,106,0.3)" }}>キャンセル</button>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 18 }}>STATUS</div>
              <div style={{ border: "1px solid var(--line)", padding: 24 }}>
                <div className="serif-en" style={{ fontStyle: "italic", color: "var(--gold-1)", fontSize: 22, letterSpacing: "0.15em", marginBottom: 6 }}>GOLD MEMBER</div>
                <div style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 18 }}>累計 14 回 · 次のステージまで 6 回</div>
                <div style={{ height: 3, background: "var(--bg-3)", position: "relative" }}>
                  <div style={{ width: "70%", height: "100%", background: "var(--gold-2)" }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "favs" && (
          favStores.length === 0
            ? <div style={{ textAlign: "center", padding: 80, color: "var(--text-dim)" }}>店舗詳細ページで ♡ を押すと、ここに保存されます。</div>
            : <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
                {favStores.map((s, i) => <StoreCard key={s.id} store={s} index={i} navigate={navigate} favs={favs} toggleFav={toggleFav} />)}
              </div>
        )}

        {tab === "bookings" && (
          <div>
            {[
              { id: "SS-2026-48201", store: "白露 — 銀座", date: "2026.05.15 18:00", status: "予約中", amount: 14800 },
              { id: "SS-2026-31884", store: "黒庵 — 麻布", date: "2026.04.02 22:00", status: "完了", amount: 8800 },
              { id: "SS-2026-22719", store: "月之間 — 京都", date: "2026.03.18 14:00", status: "完了", amount: 14500 }
            ].map(r => (
              <div key={r.id} style={{ display: "grid", gridTemplateColumns: "120px 1fr 1fr 100px 80px", gap: 24, padding: "24px 0", borderBottom: "1px solid var(--line)", alignItems: "center" }}>
                <div className="mono" style={{ color: "var(--gold-2)" }}>{r.id}</div>
                <div className="serif-jp" style={{ fontSize: 17 }}>{r.store}</div>
                <div style={{ fontSize: 13, color: "var(--text-dim)" }}>{r.date}</div>
                <div style={{ fontSize: 12, color: r.status === "完了" ? "var(--text-dim)" : "var(--gold-1)" }}>{r.status}</div>
                <div className="serif-en" style={{ color: "var(--gold-1)", fontSize: 16, textAlign: "right" }}>¥{r.amount.toLocaleString()}</div>
              </div>
            ))}
          </div>
        )}

        {tab === "settings" && (
          <div style={{ maxWidth: 600 }}>
            <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 14 }}>PROFILE</div>
            <dl style={{ borderTop: "1px solid var(--line)" }}>
              {[["氏名", "山田 太郎"], ["メール", "yamada@example.com"], ["電話", "090-XXXX-XXXX"], ["決済", "VISA •••• 4242"], ["通知", "メール / 予約前日"]].map(([k, v]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "120px 1fr auto", gap: 24, padding: "16px 0", borderBottom: "1px solid var(--line)" }}>
                  <dt style={{ fontSize: 12, color: "var(--gold-2)", letterSpacing: "0.18em" }}>{k}</dt>
                  <dd style={{ fontSize: 14 }}>{v}</dd>
                  <button style={{ fontSize: 11, color: "var(--text-dim)", letterSpacing: "0.18em" }}>編集</button>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}

// === Columns page (light) ===

function ColumnsPage({ navigate }) {
  const [cat, setCat] = useState("all");
  const cats = ["all", "作法", "文化", "健康", "店舗特集"];
  const all = [
    ...COLUMNS,
    { id: "x1", title: "水風呂、その温度の決め方", titleEn: "On Cold Bath Temperature", category: "健康", read: "9 min", photoVar: "v6" },
    { id: "x2", title: "黒庵を訪ねて — 麻布、地下のしずけさ", titleEn: "Visiting Kuro-an", category: "店舗特集", read: "14 min", photoVar: "v1" },
    { id: "x3", title: "アロマと記憶 — 香りが描く、ととのいの軌跡", titleEn: "Aroma and Memory", category: "文化", read: "11 min", photoVar: "v4" }
  ];
  const list = cat === "all" ? all : all.filter(c => c.category === cat);
  return (
    <div className="page-enter" style={{ paddingTop: 120 }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="kicker" style={{ display: "inline-flex", marginBottom: 14 }}>JOURNAL</div>
          <h1 className="serif-jp" style={{ fontSize: 48, fontWeight: 200, letterSpacing: "0.12em" }}>ととのいの読みもの</h1>
          <div className="serif-en" style={{ fontSize: 16, color: "var(--gold-2)", fontStyle: "italic", letterSpacing: "0.2em", marginTop: 14 }}>Notes on the Ritual</div>
        </div>
        <div style={{ display: "flex", gap: 28, justifyContent: "center", marginBottom: 60, borderBottom: "1px solid var(--line)" }}>
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: "16px 4px", fontSize: 13, letterSpacing: "0.18em",
              color: cat === c ? "var(--gold-1)" : "var(--text-dim)",
              borderBottom: "2px solid", borderColor: cat === c ? "var(--gold-2)" : "transparent",
              marginBottom: -1
            }}>{c === "all" ? "すべて" : c}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 36, rowGap: 60 }}>
          {list.map(c => (
            <article key={c.id}>
              <PhotoFrame variant={c.photoVar} mono={`[ ${c.titleEn} ]`} style={{ aspectRatio: "5/3", marginBottom: 18 }} />
              <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 10 }}>{c.category} · {c.read}</div>
              <h3 className="serif-jp" style={{ fontSize: 22, fontWeight: 300, letterSpacing: "0.06em", lineHeight: 1.5, marginBottom: 10 }}>{c.title}</h3>
              <div className="serif-en" style={{ fontSize: 13, color: "var(--text-dim)", fontStyle: "italic" }}>{c.titleEn}</div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
