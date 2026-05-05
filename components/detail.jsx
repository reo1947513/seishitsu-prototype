// === Store detail page ===

function DetailPage({ storeId, tweaks, navigate, favs, toggleFav }) {
  const store = STORES.find(s => s.id === storeId) || STORES[0];
  const [activeImg, setActiveImg] = React.useState(0);
  const avail = React.useMemo(() => genAvail(store.id.length), [store.id]);
  const isFav = favs.has(store.id);

  const gallery = window.DETAIL_IMGS;

  return (
    <div className="page-enter" style={{ paddingTop: 100 }}>
      {/* Breadcrumb */}
      <div className="container" style={{ paddingTop: 24, paddingBottom: 24 }}>
        <div style={{ fontSize: 12, letterSpacing: "0.18em", color: "var(--text-dim)" }}>
          <a onClick={() => navigate({ name: "home" })} style={{ cursor: "pointer" }}>HOME</a>
          <span style={{ margin: "0 14px", color: "var(--text-faint)" }}>／</span>
          <a onClick={() => navigate({ name: "search" })} style={{ cursor: "pointer" }}>店舗を探す</a>
          <span style={{ margin: "0 14px", color: "var(--text-faint)" }}>／</span>
          <span style={{ color: "var(--gold-2)" }}>{store.name}</span>
        </div>
      </div>

      {/* Gallery */}
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: 16 }}>
          <PhotoFrame src={gallery[activeImg]} style={{ aspectRatio: "16/10" }}>
            <div style={{ position: "absolute", top: 20, left: 20 }} className="kicker">FEATURED</div>
          </PhotoFrame>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {gallery.slice(1, 5).map((v, i) => (
              <PhotoFrame key={i} src={v} style={{ aspectRatio: "4/3", cursor: "pointer", outline: activeImg === i + 1 ? "1px solid var(--gold-2)" : "none", outlineOffset: 2 }}>
                <div onClick={() => setActiveImg(i + 1)} style={{ position: "absolute", inset: 0 }} />
              </PhotoFrame>
            ))}
          </div>
        </div>
      </div>

      {/* Header info */}
      <div className="container" style={{ marginTop: 60 }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 80, alignItems: "flex-start" }}>
          <div>
            <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 16 }}>{store.area} · {store.tags.join(" / ")}</div>
            <h1 className="serif-jp" style={{ fontSize: 56, fontWeight: 300, letterSpacing: "0.1em", lineHeight: 1.3, marginBottom: 14 }}>{store.name}</h1>
            <div className="serif-en" style={{ fontSize: 20, color: "var(--gold-2)", fontStyle: "italic", letterSpacing: "0.15em", marginBottom: 28 }}>{store.nameEn}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 36 }}>
              <span><StarRow value={store.rating} size={14} /> <span style={{ color: "var(--gold-1)", marginLeft: 8, fontFamily: "var(--serif-en)", fontSize: 16 }}>{store.rating}</span></span>
              <span style={{ color: "var(--text-faint)" }}>·</span>
              <span style={{ color: "var(--text-dim)", fontSize: 13 }}>{store.reviews} 件の口コミ</span>
              <span style={{ color: "var(--text-faint)" }}>·</span>
              <span style={{ color: "var(--text-dim)", fontSize: 13 }}>客室 {store.rooms} 室</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
            <button onClick={() => toggleFav(store.id)} className="btn btn-ghost">{isFav ? "♥" : "♡"} 保存</button>
            <button className="btn btn-ghost">共有</button>
          </div>
        </div>

        {/* Description with vertical rhythm */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, marginTop: 60, paddingTop: 60, borderTop: "1px solid var(--line)" }}>
          <div>
            <div className="vert serif-jp" style={{ fontSize: 18, fontWeight: 300, letterSpacing: "0.4em", height: 280, color: "var(--gold-2)" }}>
              夜のための、{store.area.split(" / ")[1]}
            </div>
          </div>
          <div>
            <div className="kicker" style={{ marginBottom: 24 }}>ABOUT THE ROOM</div>
            {store.description.split("\n").map((p, i) => (
              <p key={i} className="serif-jp" style={{ fontSize: 17, fontWeight: 300, lineHeight: 2.2, letterSpacing: "0.05em", marginBottom: 18 }}>{p}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Specs */}
      <div className="container" style={{ marginTop: 100 }}>
        <div className="kicker" style={{ marginBottom: 32 }}>FACILITIES — 設備とこだわり</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
          {[
            { label: "サウナ温度", labelEn: "Sauna", value: store.sauna.temp },
            { label: "ロウリュ", labelEn: "Löyly", value: store.sauna.loyly ? "あり" : "—" },
            { label: "水風呂", labelEn: "Cold bath", value: store.sauna.water },
            { label: "外気浴", labelEn: "Outdoor", value: store.sauna.outdoor ? "可" : "不可" },
            { label: "定員", labelEn: "Capacity", value: store.sauna.capacity }
          ].map((s, i) => (
            <div key={i} style={{ padding: "32px 24px", borderRight: i < 4 ? "1px solid var(--line)" : "none", textAlign: "center" }}>
              <div className="serif-en" style={{ fontSize: 12, fontStyle: "italic", color: "var(--gold-2)", letterSpacing: "0.2em", marginBottom: 12 }}>{s.labelEn}</div>
              <div className="serif-jp" style={{ fontSize: 28, fontWeight: 300, letterSpacing: "0.05em", color: "var(--text)", marginBottom: 6 }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "var(--text-dim)", letterSpacing: "0.2em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Plans */}
      <div className="container" style={{ marginTop: 100 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 16 }}>PLANS</div>
            <h2 className="section-title">料金プラン<span className="en">Three Ways to Reserve</span></h2>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {PLANS.map((p, i) => (
            <div key={i} style={{ border: "1px solid var(--line)", padding: "36px 32px", background: i === 1 ? "linear-gradient(180deg, rgba(201,169,117,0.06), transparent)" : "transparent", borderColor: i === 1 ? "var(--line-strong)" : "var(--line)" }}>
              <div className="serif-en" style={{ fontStyle: "italic", color: "var(--gold-2)", fontSize: 13, letterSpacing: "0.2em", marginBottom: 12 }}>— PLAN 0{i+1}</div>
              <h3 className="serif-jp" style={{ fontSize: 24, fontWeight: 300, letterSpacing: "0.1em", marginBottom: 10 }}>{p.name}</h3>
              <div style={{ color: "var(--text-dim)", fontSize: 13, marginBottom: 24 }}>{p.time}</div>
              <div className="serif-en" style={{ fontSize: 36, color: "var(--gold-1)", letterSpacing: "0.04em", marginBottom: 28 }}>¥{p.price.toLocaleString()}</div>
              <ul style={{ listStyle: "none", borderTop: "1px solid var(--line)", paddingTop: 20 }}>
                {p.includes.map((inc, k) => (
                  <li key={k} style={{ fontSize: 13, color: "var(--text-dim)", padding: "8px 0", borderBottom: "1px dotted var(--line)", display: "flex", justifyContent: "space-between" }}>
                    <span>{inc}</span>
                    <span style={{ color: "var(--gold-2)" }}>—</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="container" style={{ marginTop: 100 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 16 }}>AVAILABILITY</div>
            <h2 className="section-title">空き状況<span className="en">Next 14 Days</span></h2>
          </div>
          <div style={{ display: "flex", gap: 24, fontSize: 12, color: "var(--text-dim)" }}>
            <span><span style={{ color: "var(--gold-1)", marginRight: 6, fontSize: 16 }}>○</span>空きあり</span>
            <span><span style={{ color: "var(--paper-dim)", marginRight: 6, fontSize: 16 }}>△</span>残りわずか</span>
            <span><span style={{ color: "var(--text-faint)", marginRight: 6, fontSize: 16 }}>×</span>満室</span>
          </div>
        </div>

        <AvailabilityCalendar avail={avail} onSlotClick={(d, t) => navigate({ name: "booking", id: store.id, date: d, time: t })} />
      </div>

      {/* Access */}
      <div className="container" style={{ marginTop: 120 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 60 }}>
          <div>
            <div className="kicker" style={{ marginBottom: 24 }}>ACCESS</div>
            <h2 className="section-title" style={{ marginBottom: 28 }}>アクセス<span className="en">Getting There</span></h2>
            <dl style={{ borderTop: "1px solid var(--line)" }}>
              {[
                ["所在地", store.address],
                ["営業時間", store.hours],
                ["最寄駅", "徒歩 4 分"],
                ["定休日", "不定休"],
                ["連絡先", "03-XXXX-XXXX"]
              ].map(([k, v], i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "100px 1fr", padding: "16px 0", borderBottom: "1px solid var(--line)", gap: 24 }}>
                  <dt style={{ fontSize: 12, color: "var(--gold-2)", letterSpacing: "0.18em" }}>{k}</dt>
                  <dd style={{ fontSize: 14, color: "var(--text)" }}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <PhotoFrame style={{ aspectRatio: "16/11", background: "linear-gradient(160deg, #1c1815 0%, #0a0908 60%, #181310 100%)" }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.4, backgroundImage: "linear-gradient(rgba(201,169,117,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,117,0.08) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
            <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: "var(--gold-1)", boxShadow: "0 0 0 8px rgba(201,169,117,0.15)" }} />
              <div className="serif-en" style={{ fontSize: 12, color: "var(--gold-2)", fontStyle: "italic" }}>{store.nameEn}</div>
            </div>
          </PhotoFrame>
        </div>
      </div>

      {/* Reviews */}
      <ReviewsSection store={store} />

      {/* Floating CTA */}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 50, display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
        <div style={{ background: "rgba(15,15,15,0.95)", border: "1px solid var(--line-strong)", padding: 6, display: "flex", alignItems: "center", gap: 18, backdropFilter: "blur(12px)" }}>
          <div style={{ padding: "10px 18px" }}>
            <div className="mono" style={{ color: "var(--gold-2)" }}>FROM</div>
            <div className="serif-en" style={{ color: "var(--gold-1)", fontSize: 18 }}>¥{store.minPrice.toLocaleString()}〜</div>
          </div>
          <button className="btn btn-foil" onClick={() => navigate({ name: "booking", id: store.id })}>予約する　→</button>
        </div>
      </div>
    </div>
  );
}

function AvailabilityCalendar({ avail, onSlotClick }) {
  const days = avail.map((_, i) => {
    const d = new Date(2026, 4, 12 + i);
    return { num: d.getDate(), wd: ["日","月","火","水","木","金","土"][d.getDay()], wdColor: d.getDay() === 0 ? "#C46A6A" : d.getDay() === 6 ? "#7AA1C4" : "var(--text-dim)" };
  });
  const symbol = (s) => s === "o" ? "○" : s === "tri" ? "△" : "×";
  const color = (s) => s === "o" ? "var(--gold-1)" : s === "tri" ? "var(--paper-dim)" : "var(--text-faint)";

  return (
    <div style={{ overflowX: "auto", border: "1px solid var(--line)" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}>
        <thead>
          <tr>
            <th style={{ padding: "16px 12px", borderBottom: "1px solid var(--line-strong)", borderRight: "1px solid var(--line)", textAlign: "left", fontSize: 11, color: "var(--gold-2)", letterSpacing: "0.18em", fontWeight: 400, width: 100, background: "var(--bg-1)" }}>TIME / 時刻</th>
            {days.map((d, i) => (
              <th key={i} style={{ padding: "12px 4px", borderBottom: "1px solid var(--line-strong)", borderRight: i < 13 ? "1px solid var(--line)" : "none", fontWeight: 400, background: "var(--bg-1)" }}>
                <div className="serif-en" style={{ fontSize: 18, color: "var(--text)" }}>{d.num}</div>
                <div style={{ fontSize: 10, color: d.wdColor, letterSpacing: "0.1em", marginTop: 2 }}>{d.wd}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TIMESLOTS.map((time, ti) => (
            <tr key={ti}>
              <td style={{ padding: "14px 12px", borderRight: "1px solid var(--line)", borderBottom: ti < TIMESLOTS.length - 1 ? "1px solid var(--line)" : "none", fontFamily: "var(--serif-en)", color: "var(--text-dim)", fontSize: 14 }}>{time}</td>
              {avail.map((row, di) => (
                <td key={di} style={{ padding: 0, borderRight: di < 13 ? "1px solid var(--line)" : "none", borderBottom: ti < TIMESLOTS.length - 1 ? "1px solid var(--line)" : "none", textAlign: "center" }}>
                  <button
                    disabled={row[ti] === "x"}
                    onClick={() => row[ti] !== "x" && onSlotClick(di, time)}
                    style={{ width: "100%", height: "100%", padding: "16px 0", color: color(row[ti]), fontSize: 18, cursor: row[ti] === "x" ? "not-allowed" : "pointer", transition: "background 200ms" }}
                    onMouseEnter={e => row[ti] !== "x" && (e.currentTarget.style.background = "rgba(201,169,117,0.08)")}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >{symbol(row[ti])}</button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReviewsSection({ store }) {
  const totalReviews = RATING_DIST.reduce((a, b) => a + b.count, 0);
  return (
    <div className="container" style={{ marginTop: 120 }}>
      <div className="kicker" style={{ marginBottom: 32 }}>REVIEWS — 通った方の声</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, paddingBottom: 60, borderBottom: "1px solid var(--line)", marginBottom: 40 }}>
        <div>
          <div className="serif-en" style={{ fontSize: 72, color: "var(--gold-1)", letterSpacing: "0.04em", lineHeight: 1 }}>{store.rating}</div>
          <div style={{ marginTop: 10, marginBottom: 18 }}><StarRow value={store.rating} size={16} /></div>
          <div style={{ fontSize: 12, color: "var(--text-dim)", letterSpacing: "0.18em" }}>{store.reviews} REVIEWS</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {RATING_DIST.map(r => {
            const pct = (r.count / totalReviews) * 100;
            return (
              <div key={r.stars} style={{ display: "grid", gridTemplateColumns: "30px 1fr 50px", gap: 16, alignItems: "center" }}>
                <span style={{ color: "var(--gold-2)", fontSize: 12 }}>{r.stars}★</span>
                <div style={{ height: 4, background: "var(--bg-3)", position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, width: pct + "%", background: "var(--gold-2)" }} />
                </div>
                <span style={{ fontSize: 12, color: "var(--text-dim)", textAlign: "right" }}>{r.count}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
        {REVIEWS.map((r, i) => (
          <div key={i} style={{ border: "1px solid var(--line)", padding: 32 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ fontSize: 13, color: "var(--text)" }}>{r.name} <span style={{ color: "var(--text-dim)" }}>· {r.age}</span></div>
              <StarRow value={r.rating} />
            </div>
            <h4 className="serif-jp" style={{ fontSize: 17, fontWeight: 400, letterSpacing: "0.06em", marginBottom: 12, lineHeight: 1.5 }}>{r.title}</h4>
            <p style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.9 }}>{r.body}</p>
            <div style={{ marginTop: 18, fontSize: 11, color: "var(--text-faint)", letterSpacing: "0.18em" }}>{r.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { DetailPage });
