// === Operator LP ===

function OperatorPage({ navigate, tweaks }) {
  return (
    <div className="page-enter">
      {/* Hero */}
      <section style={{ position: "relative", minHeight: "85vh", overflow: "hidden", paddingTop: 100 }}>
        <div className="photo" style={{ position: "absolute", inset: 0, borderRadius: 0, backgroundImage: `url(${window.IMG.b})` }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 70% 50%, rgba(40,30,20,0.6), rgba(0,0,0,0.95) 80%)" }} />
        </div>
        {tweaks.steam && <SteamLayer />}
        <div className="grain" style={{ position: "absolute", inset: 0 }} />

        <div className="container" style={{ position: "relative", zIndex: 2, paddingTop: 100, paddingBottom: 100 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div className="kicker" style={{ marginBottom: 28 }}>FOR PRIVATE SAUNA OPERATORS</div>
              <h1 className="serif-jp" style={{ fontSize: 64, fontWeight: 200, letterSpacing: "0.1em", lineHeight: 1.4, marginBottom: 28 }}>
                上質な顧客に、<br />選ばれる場所へ。
              </h1>
              <p style={{ fontSize: 16, color: "var(--text-dim)", lineHeight: 2, maxWidth: 520, marginBottom: 40 }}>
                静室は、目利きされた完全個室サウナだけを掲載する招待制ポータル。<br />
                可処分所得の高い 30〜40 代を中心に、深夜・出張・記念日利用の確かな送客を。
              </p>
              <div style={{ display: "flex", gap: 14 }}>
                <button className="btn btn-foil">掲載のお問い合わせ　→</button>
                <button className="btn btn-ghost">資料を請求</button>
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <PhotoFrame src={window.IMG.e} style={{ aspectRatio: "3/4" }}>
                <div style={{ position: "absolute", bottom: 24, left: 24, right: 24, padding: 20, background: "rgba(10,10,10,0.85)", border: "1px solid var(--line-strong)" }}>
                  <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 6 }}>NETWORK · 2026</div>
                  <div className="serif-en" style={{ fontSize: 28, color: "var(--gold-1)" }}>62 ROOMS · 6 CITIES</div>
                </div>
              </PhotoFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section style={{ padding: "120px 0 80px" }}>
        <div className="container">
          <div className="kicker" style={{ marginBottom: 24, justifyContent: "center", display: "flex" }}>BY THE NUMBERS</div>
          <h2 className="section-title" style={{ textAlign: "center", marginBottom: 80 }}>静室の送客力<span className="en">Quality, not Quantity</span></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            {[
              { num: "82%", label: "30〜40代会員比率", en: "Core demographic" },
              { num: "¥18,400", label: "平均単価", en: "Avg. ticket size" },
              { num: "3.2回", label: "月次再訪率", en: "Monthly revisits" },
              { num: "4.7★", label: "平均満足度", en: "Member rating" }
            ].map((s, i) => (
              <div key={i} style={{ padding: "48px 32px", borderRight: i < 3 ? "1px solid var(--line)" : "none", textAlign: "center" }}>
                <div className="serif-en" style={{ fontSize: 48, color: "var(--gold-1)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 18 }}>{s.num}</div>
                <div style={{ fontSize: 13, color: "var(--text)", letterSpacing: "0.1em", marginBottom: 6 }}>{s.label}</div>
                <div className="serif-en" style={{ fontSize: 11, fontStyle: "italic", color: "var(--gold-2)", letterSpacing: "0.18em" }}>— {s.en}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section style={{ padding: "100px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, marginBottom: 60 }}>
            <div>
              <div className="kicker" style={{ marginBottom: 24 }}>BENEFITS</div>
              <h2 className="section-title">掲載のメリット<span className="en">Three Reasons</span></h2>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { num: "01", title: "送客力", titleEn: "Targeted Reach", body: "編集審査を通過した、上質志向のアクティブ会員のみを送客。広告では届かない層へ。" },
              { num: "02", title: "決済代行", titleEn: "Payment Handling", body: "事前決済・無断キャンセル防止・売上集約まで一括代行。店舗の運営負荷を最小化。" },
              { num: "03", title: "顧客管理", titleEn: "CRM Suite", body: "予約・リピート・口コミの一元管理。指名顧客への限定オファー機能を標準搭載。" }
            ].map(b => (
              <div key={b.num} style={{ border: "1px solid var(--line)", padding: 36, transition: "all 300ms" }}>
                <div className="serif-en" style={{ fontStyle: "italic", color: "var(--gold-2)", fontSize: 28, letterSpacing: "0.05em", marginBottom: 28 }}>— {b.num}</div>
                <h3 className="serif-jp" style={{ fontSize: 26, fontWeight: 300, letterSpacing: "0.1em", marginBottom: 8 }}>{b.title}</h3>
                <div className="serif-en" style={{ color: "var(--gold-2)", fontStyle: "italic", fontSize: 13, letterSpacing: "0.18em", marginBottom: 22 }}>{b.titleEn}</div>
                <p style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 2 }}>{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: "100px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="kicker" style={{ display: "inline-flex", marginBottom: 24 }}>PRICING</div>
            <h2 className="section-title">料金プラン<span className="en">Pay as You Grow</span></h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, maxWidth: 920, margin: "0 auto" }}>
            <div style={{ border: "1px solid var(--line-strong)", padding: 40 }}>
              <div className="serif-en" style={{ color: "var(--gold-2)", fontStyle: "italic", letterSpacing: "0.2em", marginBottom: 14 }}>— PLAN A</div>
              <h3 className="serif-jp" style={{ fontSize: 28, fontWeight: 300, letterSpacing: "0.1em", marginBottom: 8 }}>成果報酬型</h3>
              <div className="serif-en" style={{ fontSize: 14, color: "var(--text-dim)", fontStyle: "italic", marginBottom: 32 }}>Performance based</div>
              <div className="serif-en" style={{ fontSize: 56, color: "var(--gold-1)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 8 }}>10%</div>
              <div style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 28 }}>予約成立時の手数料</div>
              <ul style={{ listStyle: "none", borderTop: "1px solid var(--line)", paddingTop: 16 }}>
                {["初期費用 0 円", "月額固定費なし", "予約管理ダッシュボード", "決済代行込み"].map(l => (
                  <li key={l} style={{ padding: "10px 0", fontSize: 13, color: "var(--text-dim)", borderBottom: "1px dotted var(--line)" }}>· {l}</li>
                ))}
              </ul>
            </div>
            <div style={{ border: "1px solid var(--gold-2)", padding: 40, background: "linear-gradient(180deg, rgba(201,169,117,0.06), transparent)", position: "relative" }}>
              <div style={{ position: "absolute", top: 16, right: 16, padding: "4px 10px", border: "1px solid var(--gold-2)", color: "var(--gold-1)", fontSize: 10, letterSpacing: "0.2em" }}>RECOMMENDED</div>
              <div className="serif-en" style={{ color: "var(--gold-2)", fontStyle: "italic", letterSpacing: "0.2em", marginBottom: 14 }}>— PLAN B</div>
              <h3 className="serif-jp" style={{ fontSize: 28, fontWeight: 300, letterSpacing: "0.1em", marginBottom: 8 }}>月額定額型</h3>
              <div className="serif-en" style={{ fontSize: 14, color: "var(--text-dim)", fontStyle: "italic", marginBottom: 32 }}>Flat monthly</div>
              <div className="serif-en" style={{ fontSize: 56, color: "var(--gold-1)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 8 }}>¥48,000<span style={{ fontSize: 16, color: "var(--text-dim)" }}>/月</span></div>
              <div style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 28 }}>手数料は予約あたり 3%</div>
              <ul style={{ listStyle: "none", borderTop: "1px solid var(--line)", paddingTop: 16 }}>
                {["特集枠への優先掲載", "撮影・取材付き", "API 連携・在庫同期", "専任マネージャー"].map(l => (
                  <li key={l} style={{ padding: "10px 0", fontSize: 13, color: "var(--text-dim)", borderBottom: "1px dotted var(--line)" }}>· {l}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "100px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, marginBottom: 60 }}>
            <div>
              <div className="kicker" style={{ marginBottom: 24 }}>VOICES</div>
              <h2 className="section-title">掲載店舗の声<span className="en">From Our Partners</span></h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { quote: "客層が変わった。常連の顔ぶれが、まさに想定通りの方々に。", who: "黒庵 麻布 オーナー", img: window.IMG.a },
              { quote: "深夜枠の埋まり方が、半年で 3 倍に。手数料は十分すぎる対価。", who: "闇月 中目黒 店長", img: window.IMG.d },
              { quote: "特集記事で取り上げられて以降、記念日予約が常時埋まる状態に。", who: "月之間 京都 女将", img: window.IMG.c }
            ].map((t, i) => (
              <div key={i} style={{ border: "1px solid var(--line)", padding: 32, background: "var(--bg-1)" }}>
                <div className="serif-en" style={{ fontSize: 56, color: "var(--gold-2)", lineHeight: 0.5, marginBottom: 20, fontStyle: "italic" }}>"</div>
                <p className="serif-jp" style={{ fontSize: 17, fontWeight: 300, lineHeight: 1.9, letterSpacing: "0.05em", marginBottom: 28 }}>{t.quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 16, borderTop: "1px solid var(--line)" }}>
                  <PhotoFrame src={t.img} style={{ width: 44, height: 44 }} />
                  <div className="mono" style={{ color: "var(--gold-2)" }}>— {t.who}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section style={{ padding: "100px 0" }}>
        <div className="container" style={{ maxWidth: 880 }}>
          <div style={{ border: "1px solid var(--line-strong)", padding: "60px 60px", background: "var(--bg-1)" }}>
            <div style={{ textAlign: "center", marginBottom: 50 }}>
              <div className="kicker" style={{ display: "inline-flex", marginBottom: 20 }}>APPLY</div>
              <h2 className="section-title">掲載のお問い合わせ<span className="en">Get in Touch</span></h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                ["店舗名", "黒庵 麻布"],
                ["ご担当者名", "佐々木 京"],
                ["電話番号", "03-XXXX-XXXX"],
                ["メール", "info@example.com"],
                ["都道府県", "東京都"],
                ["客室数", "4 室"]
              ].map(([k, v], i) => (
                <div key={i}>
                  <label style={{ fontSize: 11, color: "var(--gold-2)", letterSpacing: "0.18em" }}>{k.toUpperCase()} — {k}</label>
                  <input defaultValue={v} style={{ ...inputStyle, width: "100%", marginTop: 6, fontFamily: "var(--sans-jp)", letterSpacing: "0.04em", fontSize: 14 }} />
                </div>
              ))}
              <div style={{ gridColumn: "span 2" }}>
                <label style={{ fontSize: 11, color: "var(--gold-2)", letterSpacing: "0.18em" }}>MESSAGE — ご相談内容</label>
                <textarea defaultValue="深夜枠の集客強化と、海外顧客への露出を検討しています。撮影付きプランの詳細をお聞かせください。"
                  style={{ ...inputStyle, width: "100%", marginTop: 6, minHeight: 130, fontFamily: "var(--sans-jp)", letterSpacing: "0.04em", fontSize: 14, lineHeight: 1.7 }} />
              </div>
            </div>

            <div style={{ marginTop: 36, display: "flex", justifyContent: "center" }}>
              <button className="btn btn-foil" style={{ padding: "18px 48px" }}>送信する　→</button>
            </div>
            <div style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "var(--text-dim)" }}>送信後、3 営業日以内に編集部よりご連絡いたします。</div>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { OperatorPage });
