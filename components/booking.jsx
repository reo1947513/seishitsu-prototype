// === Booking flow — 4 steps ===

function BookingPage({ storeId, navigate }) {
  const store = STORES.find(s => s.id === storeId) || STORES[0];
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({
    date: "2026.05.15",
    time: "18:00",
    plan: 1,
    guests: 2,
    addons: new Set(),
    note: "",
    name: "山田 太郎",
    email: "yamada@example.com",
    phone: "090-XXXX-XXXX",
    cardName: "TARO YAMADA",
    cardNum: "•••• •••• •••• 4242",
    cardExp: "08/29",
    cardCvc: "•••"
  });
  const update = (patch) => setData(d => ({ ...d, ...patch }));
  const toggleAddon = (id) => {
    const next = new Set(data.addons);
    if (next.has(id)) next.delete(id); else next.add(id);
    update({ addons: next });
  };

  const plan = PLANS[data.plan];
  const addonTotal = [...data.addons].reduce((s, id) => s + ADDONS.find(a => a.id === id).price, 0);
  const total = plan.price + addonTotal;

  const STEPS = ["日時の選択", "情報入力", "確認・お支払い", "予約完了"];

  return (
    <div className="page-enter" style={{ paddingTop: 120, minHeight: "100vh" }}>
      <div className="container" style={{ maxWidth: 1100 }}>
        {/* Step indicator */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", marginBottom: 60 }}>
          {STEPS.map((s, i) => (
            <div key={i} style={{ padding: "28px 24px", borderRight: i < 3 ? "1px solid var(--line)" : "none", position: "relative", opacity: i <= step ? 1 : 0.4 }}>
              {i <= step && <div style={{ position: "absolute", top: -1, left: 0, right: 0, height: 1, background: "var(--gold-2)" }} />}
              <div className="serif-en" style={{ fontSize: 12, fontStyle: "italic", color: i === step ? "var(--gold-1)" : "var(--gold-2)", letterSpacing: "0.2em", marginBottom: 10 }}>STEP — 0{i+1}</div>
              <div className="serif-jp" style={{ fontSize: 18, fontWeight: 300, letterSpacing: "0.1em", color: i === step ? "var(--text)" : "var(--text-dim)" }}>{s}</div>
              {i === step && <div style={{ position: "absolute", left: 24, bottom: 18, width: 18, height: 1, background: "var(--gold-2)" }} />}
            </div>
          ))}
        </div>

        {/* Store summary header */}
        {step < 3 && (
          <div style={{ display: "flex", gap: 24, alignItems: "center", marginBottom: 60, paddingBottom: 36, borderBottom: "1px solid var(--line)" }}>
            <PhotoFrame src={store.img} style={{ width: 110, height: 80, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 6 }}>{store.area}</div>
              <h2 className="serif-jp" style={{ fontSize: 26, fontWeight: 300, letterSpacing: "0.08em" }}>{store.name}</h2>
            </div>
            <button onClick={() => navigate({ name: "detail", id: store.id })} className="btn btn-ghost" style={{ fontSize: 11 }}>店舗詳細へ戻る</button>
          </div>
        )}

        {/* Step content */}
        <div style={{ display: "grid", gridTemplateColumns: step < 3 ? "2fr 1fr" : "1fr", gap: 60 }}>
          <div>
            {step === 0 && <Step1 data={data} update={update} store={store} />}
            {step === 1 && <Step2 data={data} update={update} toggleAddon={toggleAddon} />}
            {step === 2 && <Step3 data={data} update={update} plan={plan} total={total} />}
            {step === 3 && <Step4 store={store} data={data} plan={plan} total={total} navigate={navigate} />}
          </div>
          {step < 3 && <BookingSummary store={store} data={data} plan={plan} total={total} addonTotal={addonTotal} />}
        </div>

        {/* Nav */}
        {step < 3 && (
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 80, paddingTop: 36, borderTop: "1px solid var(--line)" }}>
            <button className="btn btn-ghost" onClick={() => step === 0 ? navigate({ name: "detail", id: store.id }) : setStep(step - 1)}>
              ← {step === 0 ? "店舗ページへ戻る" : "前のステップ"}
            </button>
            <button className="btn btn-foil" onClick={() => setStep(step + 1)}>
              {step === 2 ? "この内容で予約を確定する" : "次のステップへ"}　→
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Step1({ data, update, store }) {
  const days = [...Array(14)].map((_, i) => {
    const d = new Date(2026, 4, 12 + i);
    return { key: `2026.05.${String(d.getDate()).padStart(2,"0")}`, num: d.getDate(), wd: ["日","月","火","水","木","金","土"][d.getDay()], dow: d.getDay() };
  });

  return (
    <div>
      <div className="kicker" style={{ marginBottom: 24 }}>SELECT DATE & TIME</div>
      <h2 className="section-title" style={{ marginBottom: 36 }}>日時を選ぶ<span className="en">When would you like to visit?</span></h2>

      <div style={{ marginBottom: 40 }}>
        <div className="mono" style={{ marginBottom: 16, color: "var(--gold-2)" }}>DATE — 日付</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>
          {days.map(d => (
            <button key={d.key} onClick={() => update({ date: d.key })} style={{
              padding: "16px 8px", border: "1px solid", borderColor: data.date === d.key ? "var(--gold-2)" : "var(--line)",
              background: data.date === d.key ? "rgba(201,169,117,0.08)" : "transparent", textAlign: "center", transition: "all 200ms"
            }}>
              <div className="serif-en" style={{ fontSize: 22, color: data.date === d.key ? "var(--gold-1)" : "var(--text)" }}>{d.num}</div>
              <div style={{ fontSize: 10, marginTop: 4, color: d.dow === 0 ? "#C46A6A" : d.dow === 6 ? "#7AA1C4" : "var(--text-dim)", letterSpacing: "0.1em" }}>{d.wd}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mono" style={{ marginBottom: 16, color: "var(--gold-2)" }}>TIME — 時刻</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
          {TIMESLOTS.map(t => (
            <button key={t} onClick={() => update({ time: t })} style={{
              padding: "18px 8px", border: "1px solid", borderColor: data.time === t ? "var(--gold-2)" : "var(--line)",
              background: data.time === t ? "rgba(201,169,117,0.08)" : "transparent", color: data.time === t ? "var(--gold-1)" : "var(--text)",
              fontFamily: "var(--serif-en)", fontSize: 18, letterSpacing: "0.1em", transition: "all 200ms"
            }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 50 }}>
        <div className="mono" style={{ marginBottom: 16, color: "var(--gold-2)" }}>PLAN — プラン</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {PLANS.map((p, i) => (
            <button key={i} onClick={() => update({ plan: i })} style={{
              padding: "20px 24px", border: "1px solid", borderColor: data.plan === i ? "var(--gold-2)" : "var(--line)",
              background: data.plan === i ? "rgba(201,169,117,0.06)" : "transparent",
              display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 200ms", textAlign: "left"
            }}>
              <div>
                <div className="serif-jp" style={{ fontSize: 18, fontWeight: 300, letterSpacing: "0.08em", marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "var(--text-dim)" }}>{p.time} · {p.includes.slice(0,2).join(" / ")} 他</div>
              </div>
              <div className="serif-en" style={{ fontSize: 22, color: "var(--gold-1)" }}>¥{p.price.toLocaleString()}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step2({ data, update, toggleAddon }) {
  return (
    <div>
      <div className="kicker" style={{ marginBottom: 24 }}>YOUR DETAILS</div>
      <h2 className="section-title" style={{ marginBottom: 36 }}>ご利用情報<span className="en">A few details to confirm.</span></h2>

      <div style={{ marginBottom: 40 }}>
        <div className="mono" style={{ marginBottom: 14, color: "var(--gold-2)" }}>GUESTS — 人数</div>
        <div style={{ display: "flex", gap: 8 }}>
          {[1,2,3].map(n => (
            <button key={n} onClick={() => update({ guests: n })} style={{
              flex: 1, padding: "16px", border: "1px solid", borderColor: data.guests === n ? "var(--gold-2)" : "var(--line)",
              background: data.guests === n ? "rgba(201,169,117,0.08)" : "transparent", color: data.guests === n ? "var(--gold-1)" : "var(--text)",
              fontFamily: "var(--serif-en)", fontSize: 20
            }}>{n} 名</button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 40 }}>
        <div className="mono" style={{ marginBottom: 14, color: "var(--gold-2)" }}>OPTIONS — オプション</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {ADDONS.map(a => {
            const on = data.addons.has(a.id);
            return (
              <button key={a.id} onClick={() => toggleAddon(a.id)} style={{
                padding: "16px 20px", border: "1px solid", borderColor: on ? "var(--gold-2)" : "var(--line)",
                background: on ? "rgba(201,169,117,0.06)" : "transparent",
                display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left", transition: "all 200ms"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 16, height: 16, border: "1px solid var(--gold-2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold-1)", fontSize: 12 }}>{on ? "✓" : ""}</div>
                  <div className="serif-jp" style={{ fontSize: 14 }}>{a.label}</div>
                </div>
                <div className="serif-en" style={{ color: "var(--gold-2)" }}>+¥{a.price.toLocaleString()}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mono" style={{ marginBottom: 14, color: "var(--gold-2)" }}>NOTE — ご要望</div>
        <textarea
          value={data.note} onChange={e => update({ note: e.target.value })}
          placeholder="記念日・苦手な香り・体調などあればお聞かせください"
          style={{ width: "100%", minHeight: 100, background: "var(--bg-2)", border: "1px solid var(--line)", padding: "14px 18px", color: "var(--text)", fontFamily: "var(--sans-jp)", fontSize: 14, lineHeight: 1.7, resize: "vertical" }}
        />
      </div>

      <div style={{ marginTop: 40 }}>
        <div className="mono" style={{ marginBottom: 14, color: "var(--gold-2)" }}>CONTACT — ご連絡先</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { k: "name", label: "お名前" },
            { k: "email", label: "メール" },
            { k: "phone", label: "電話番号" }
          ].map(f => (
            <div key={f.k} style={{ gridColumn: f.k === "phone" ? "span 2" : "auto" }}>
              <label style={{ fontSize: 11, color: "var(--text-dim)", letterSpacing: "0.18em" }}>{f.label}</label>
              <input value={data[f.k]} onChange={e => update({ [f.k]: e.target.value })}
                style={{ width: "100%", marginTop: 6, background: "var(--bg-2)", border: "1px solid var(--line)", padding: "12px 16px", color: "var(--text)", fontFamily: "var(--sans-jp)", fontSize: 14 }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step3({ data, plan, total }) {
  return (
    <div>
      <div className="kicker" style={{ marginBottom: 24 }}>CONFIRM & PAY</div>
      <h2 className="section-title" style={{ marginBottom: 36 }}>確認とお支払い<span className="en">Review and complete reservation.</span></h2>

      <div style={{ border: "1px solid var(--line-strong)", padding: 32, marginBottom: 36, background: "linear-gradient(180deg, rgba(201,169,117,0.04), transparent)" }}>
        <div className="serif-en" style={{ color: "var(--gold-2)", fontStyle: "italic", letterSpacing: "0.2em", fontSize: 12, marginBottom: 16 }}>— RESERVATION SUMMARY</div>
        <dl style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "14px 24px" }}>
          {[
            ["日時", `${data.date}　${data.time}`],
            ["プラン", plan.name],
            ["人数", `${data.guests} 名`],
            ["オプション", [...data.addons].length ? [...data.addons].map(id => ADDONS.find(a => a.id === id).label).join(" / ") : "—"],
            ["ご要望", data.note || "—"]
          ].map(([k, v], i) => (
            <React.Fragment key={i}>
              <dt style={{ fontSize: 12, color: "var(--gold-2)", letterSpacing: "0.18em", paddingTop: 2 }}>{k}</dt>
              <dd className="serif-jp" style={{ fontSize: 15, color: "var(--text)" }}>{v}</dd>
            </React.Fragment>
          ))}
        </dl>
        <div style={{ marginTop: 28, paddingTop: 20, borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div className="serif-jp" style={{ fontSize: 16, letterSpacing: "0.1em" }}>合計（税込）</div>
          <div className="serif-en" style={{ fontSize: 32, color: "var(--gold-1)" }}>¥{total.toLocaleString()}</div>
        </div>
      </div>

      <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 14 }}>PAYMENT — お支払い情報</div>
      <div style={{ border: "1px solid var(--line)", padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          <div className="serif-jp" style={{ fontSize: 14 }}>クレジットカード</div>
          <div style={{ display: "flex", gap: 8, fontSize: 11, color: "var(--text-dim)", letterSpacing: "0.2em" }}>VISA · MASTER · AMEX · JCB</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 10 }}>
          <input value={data.cardNum} readOnly style={inputStyle} />
          <input value={data.cardExp} readOnly placeholder="MM/YY" style={inputStyle} />
          <input value={data.cardCvc} readOnly placeholder="CVC" style={inputStyle} />
        </div>
        <input value={data.cardName} readOnly placeholder="CARD HOLDER" style={{ ...inputStyle, marginTop: 10, width: "100%" }} />
      </div>

      <div style={{ marginTop: 24, fontSize: 12, color: "var(--text-dim)", lineHeight: 1.8 }}>
        ※ 決済は予約確定時に行われます。前日 18:00 までキャンセル可能、以降は所定のキャンセル料が発生いたします。<br />
        ※「予約を確定する」ボタンを押下することで <a style={{ color: "var(--gold-2)", textDecoration: "underline" }}>利用規約</a> および <a style={{ color: "var(--gold-2)", textDecoration: "underline" }}>キャンセルポリシー</a> に同意したものとみなされます。
      </div>
    </div>
  );
}

const inputStyle = { background: "var(--bg-2)", border: "1px solid var(--line)", padding: "12px 16px", color: "var(--text)", fontFamily: "var(--mono)", fontSize: 13, letterSpacing: "0.1em" };

function Step4({ store, data, plan, total, navigate }) {
  const reservationId = "SS-2026-" + Math.floor(Math.random() * 90000 + 10000);
  return (
    <div style={{ textAlign: "center", padding: "60px 24px", maxWidth: 720, margin: "0 auto" }}>
      <div className="serif-en" style={{ color: "var(--gold-2)", fontStyle: "italic", letterSpacing: "0.4em", fontSize: 14, marginBottom: 30 }}>— RESERVATION CONFIRMED —</div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, marginBottom: 40 }}>
        <div style={{ width: 80, height: 1, background: "var(--gold-2)" }} />
        <div className="vert serif-jp" style={{ height: 140, fontSize: 28, fontWeight: 200, letterSpacing: "0.4em", color: "var(--gold-1)" }}>御予約承りました</div>
        <div style={{ width: 80, height: 1, background: "var(--gold-2)" }} />
      </div>

      <h1 className="serif-jp" style={{ fontSize: 36, fontWeight: 300, letterSpacing: "0.1em", marginBottom: 16 }}>{store.name}</h1>
      <div style={{ color: "var(--text-dim)", fontSize: 14, marginBottom: 40 }}>{data.date}　{data.time}　·　{data.guests}名　·　{plan.name}</div>

      <div style={{ display: "inline-block", border: "1px solid var(--line-strong)", padding: "24px 56px", background: "linear-gradient(180deg, rgba(201,169,117,0.05), transparent)" }}>
        <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 10 }}>RESERVATION NO.</div>
        <div className="serif-en" style={{ fontSize: 28, color: "var(--gold-1)", letterSpacing: "0.15em" }}>{reservationId}</div>
      </div>

      <div style={{ marginTop: 50, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 480, margin: "50px auto 0" }}>
        <div style={{ padding: 20, border: "1px solid var(--line)" }}>
          <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 8 }}>STORE</div>
          <div style={{ fontSize: 13, color: "var(--text)" }}>{store.address}</div>
          <div style={{ fontSize: 13, color: "var(--text-dim)", marginTop: 4 }}>03-XXXX-XXXX</div>
        </div>
        <div style={{ padding: 20, border: "1px solid var(--line)" }}>
          <div className="mono" style={{ color: "var(--gold-2)", marginBottom: 8 }}>TOTAL</div>
          <div className="serif-en" style={{ fontSize: 22, color: "var(--gold-1)" }}>¥{total.toLocaleString()}</div>
          <div style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 4 }}>決済済</div>
        </div>
      </div>

      <p style={{ marginTop: 50, fontSize: 13, color: "var(--text-dim)", lineHeight: 1.9 }}>
        ご予約の詳細を {data.email} へお送りいたしました。<br />
        当日は予約番号と身分証をご提示ください。お会いできるのを楽しみにしております。
      </p>

      <div style={{ marginTop: 50, display: "flex", justifyContent: "center", gap: 14 }}>
        <button className="btn btn-foil" onClick={() => navigate({ name: "mypage" })}>マイページへ　→</button>
        <button className="btn btn-ghost" onClick={() => navigate({ name: "home" })}>トップへ戻る</button>
      </div>
    </div>
  );
}

function BookingSummary({ store, data, plan, total, addonTotal }) {
  return (
    <aside style={{ position: "sticky", top: 100, alignSelf: "flex-start" }}>
      <div style={{ border: "1px solid var(--line-strong)", padding: 0 }}>
        <PhotoFrame src={store.img} style={{ aspectRatio: "5/3" }} />
        <div style={{ padding: 24 }}>
          <div className="serif-en" style={{ color: "var(--gold-2)", fontStyle: "italic", letterSpacing: "0.2em", fontSize: 11, marginBottom: 8 }}>— ORDER SUMMARY</div>
          <div className="serif-jp" style={{ fontSize: 18, fontWeight: 300, letterSpacing: "0.08em", marginBottom: 4 }}>{store.name}</div>
          <div style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 20 }}>{store.area}</div>

          <dl style={{ borderTop: "1px solid var(--line)", paddingTop: 16, fontSize: 13 }}>
            {[
              ["日時", `${data.date} ${data.time}`],
              ["人数", `${data.guests} 名`],
              ["プラン", plan.name]
            ].map(([k, v], i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", color: "var(--text-dim)" }}>
                <span>{k}</span>
                <span style={{ color: "var(--text)" }}>{v}</span>
              </div>
            ))}
          </dl>

          <dl style={{ borderTop: "1px solid var(--line)", paddingTop: 16, marginTop: 16, fontSize: 13 }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", color: "var(--text-dim)" }}>
              <span>プラン料金</span><span style={{ color: "var(--text)" }}>¥{plan.price.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", color: "var(--text-dim)" }}>
              <span>オプション</span><span style={{ color: "var(--text)" }}>¥{addonTotal.toLocaleString()}</span>
            </div>
          </dl>

          <div style={{ borderTop: "1px solid var(--gold-2)", marginTop: 16, paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="serif-jp" style={{ fontSize: 14, letterSpacing: "0.1em" }}>合計</span>
            <span className="serif-en" style={{ fontSize: 24, color: "var(--gold-1)" }}>¥{total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

Object.assign(window, { BookingPage });
