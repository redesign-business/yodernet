const ctaHref = "mailto:sold@yodernet.com?subject=Carson%20Valley%20real%20estate";

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="YoderNet home">
          <span className="brand-mark">Y</span>
          <span>YODER<span className="brand-light">NET</span></span>
        </a>
        <div className="nav-links">
          <a href="#expertise">Expertise</a>
          <a href="#market">Market</a>
          <a href="#guide">Area guide</a>
          <a href="#questions">FAQ</a>
        </div>
        <a className="button button-small" href={ctaHref}>Talk to Verle <Arrow /></a>
      </nav>

      <header className="hero" id="top">
        <img className="hero-image" src="/images/sub-about-8a75ea39a3.jpg" alt="Carson Valley beneath the Sierra Nevada mountains" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">Carson Valley, Nevada · Local real estate</p>
          <h1>Clear advice.<br /><em>Higher ground.</em></h1>
          <p className="hero-copy">Buy, sell, or rethink what your property can do with an experienced local Realtor who knows the valley and the numbers behind it.</p>
          <a className="button button-cream" href={ctaHref}>Talk to Verle <Arrow /></a>
        </div>
        <div className="hero-signature">
          <span>VERLE YODER</span>
          <small>REALTOR® · NV DRE# S.190177</small>
        </div>
      </header>

      <section className="proof-bar" aria-label="Experience and credentials">
        <div><strong>18+</strong><span>years buying &amp;<br />selling real estate</span></div>
        <div><strong>16+</strong><span>years solving<br />real estate issues</span></div>
        <div className="proof-license"><strong>Licensed</strong><span>Realtor® with CalNeva Realty<br />NV DRE# S.190177</span></div>
      </section>

      <section className="intro" id="expertise">
        <div className="portrait-wrap">
          <div className="portrait-frame">
            <img src="/images/verle2018-head-5344b74757.jpg" alt="Verle Yoder, Carson Valley Realtor" />
          </div>
          <div className="portrait-note">Based here.<br />Invested here.</div>
        </div>
        <div className="intro-copy">
          <p className="eyebrow">A practical point of view</p>
          <h2>Real estate advice from someone who has lived the decisions.</h2>
          <p className="lead">Verle doesn’t just market property. He owns investment properties himself and understands the real tradeoffs between selling, renting, reinvesting, and holding.</p>
          <div className="rule" />
          <div className="expertise-list">
            <div><span>01</span><p><b>Buy with context.</b> Understand neighborhoods, market conditions, financing, and the true value behind a home.</p></div>
            <div><span>02</span><p><b>Sell with intent.</b> Thoughtful presentation, proven marketing, clear communication, and strong negotiation.</p></div>
            <div><span>03</span><p><b>Invest with clarity.</b> Straightforward property analysis, rental considerations, and 1031 exchange concepts.</p></div>
          </div>
          <a className="text-link" href={ctaHref}>Talk to Verle <Arrow /></a>
        </div>
      </section>

      <section className="market" id="market">
        <div className="market-head">
          <div>
            <p className="eyebrow light">Evidence, not instinct</p>
            <h2>Know what the<br /><em>market is saying.</em></h2>
          </div>
          <p>Monthly snapshots and a deep sales history help turn a noisy market into useful decisions. Verle tracks prices, inventory, affordability, and rates across Carson Valley.</p>
        </div>
        <div className="chart-grid">
          <figure className="chart-main">
            <img src="/images/june2026-snapshot1-a0e366d4f3.jpg" alt="June 2026 Carson Valley real estate market snapshot" />
            <figcaption><span>Latest snapshot</span><b>June 2026</b></figcaption>
          </figure>
          <figure className="chart-side">
            <img src="/images/medianhomeprices-2fb436f67a.jpg" alt="Historical median home prices chart" />
            <figcaption><span>Long view</span><b>Median home prices</b></figcaption>
          </figure>
          <div className="market-card">
            <span className="market-card-label">Home value</span>
            <h3>What could your home command today?</h3>
            <p>Get a complimentary market analysis designed around your property, not a generic estimate.</p>
            <a className="button button-cream" href={ctaHref}>Talk to Verle <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="service">
        <div className="values-art">
          <img src="/images/core-values-f6ddfa67b9.jpg" alt="Verle Yoder core values" />
        </div>
        <div className="service-copy">
          <p className="eyebrow">Service, step by step</p>
          <blockquote>“My clients deserve the absolute best and that’s what I strive to deliver.”</blockquote>
          <p>Expect a complete explanation of the process, useful market briefings, careful agreement review, firm negotiation, closing coordination, and personal updates all the way through.</p>
          <ul>
            <li>Honest property and market guidance</li>
            <li>Clear, ongoing personal communication</li>
            <li>Coordination with lenders, inspectors &amp; escrow</li>
            <li>Follow-up after the keys change hands</li>
          </ul>
          <a className="text-link" href={ctaHref}>Talk to Verle <Arrow /></a>
        </div>
      </section>

      <section className="guide" id="guide">
        <div className="guide-image">
          <img src="/images/sub-guide-cb93ec4f03.jpg" alt="The Sierra Nevada overlooking Carson Valley" />
          <span>39.1638° N<br />119.7674° W</span>
        </div>
        <div className="guide-copy">
          <p className="eyebrow light">Your next chapter, mapped</p>
          <h2>Meet the valley<br />before you move.</h2>
          <p>From historic Genoa to Gardnerville, Minden, Johnson Lane, and Topaz Lake, get the local context that listing pages leave out.</p>
          <div className="guide-bottom">
            <img src="/images/carsonvalleyguide-b1dcd9d5b2.jpg" alt="Carson Valley Nevada visitor guide cover" />
            <div>
              <span>Complimentary local resource</span>
              <h3>Carson Valley Visitor Guide</h3>
              <a className="button button-cream" href={ctaHref}>Talk to Verle <Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="faq" id="questions">
        <div className="faq-title">
          <p className="eyebrow">Straight answers</p>
          <h2>Good questions<br />are a good start.</h2>
          <div className="mini-landscape">
            <img src="/images/morecharts-6e767e1e1f.jpg" alt="Carson Valley home sales charts overview" />
          </div>
        </div>
        <div className="questions">
          <details open>
            <summary>Should I sell my property or rent it out?<span>+</span></summary>
            <p>It depends on cash flow, maintenance, taxes, your timeline, and the property’s potential. As an investment-property owner, Verle can help you assess the practical pros and cons.</p>
          </details>
          <details>
            <summary>How do I know what my home is worth?<span>+</span></summary>
            <p>A Comparable Market Analysis looks beyond automated estimates to recent sales, current competition, condition, location, and today’s buyer behavior.</p>
          </details>
          <details>
            <summary>Can you help with investment property?<span>+</span></summary>
            <p>Yes. Verle specializes in real estate investment and can explain simple property analysis, potential income, and 1031 exchange concepts.</p>
          </details>
          <details>
            <summary>Which Carson Valley area is right for me?<span>+</span></summary>
            <p>That depends on your pace, commute, setting, and plans. Local guidance can help narrow Gardnerville, Minden, Genoa, Johnson Lane, Topaz Lake, and nearby communities.</p>
          </details>
        </div>
      </section>

      <section className="final-cta">
        <img src="/images/calneva-realty-logo-533d2373c1.jpg" alt="CalNeva Realty" />
        <p className="eyebrow light">Your move, made clearer</p>
        <h2>Let’s talk about<br /><em>what comes next.</em></h2>
        <a className="button button-cream" href={ctaHref}>Talk to Verle <Arrow /></a>
        <p className="contact-line">(775) 781-3739 · sold@yodernet.com</p>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top"><span className="brand-mark">Y</span><span>YODER<span className="brand-light">NET</span></span></a>
        <p>Verle Yoder, Realtor® · CalNeva Realty<br />931 Mica Drive, Suite 3, Carson City, NV 89705</p>
        <p>NV DRE# S.190177<br />© 2026 YoderNet</p>
      </footer>

      <style>{`
        :root { --ink:#142821; --pine:#183b31; --sage:#a8b5a0; --cream:#f3efe5; --paper:#faf8f2; --rust:#bb593b; --line:rgba(20,40,33,.18); }
        * { box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        body { margin:0; background:var(--paper); color:var(--ink); font-family:Arial, Helvetica, sans-serif; }
        a { color:inherit; text-decoration:none; }
        img { display:block; width:100%; }
        .nav { height:88px; display:flex; align-items:center; padding:0 5vw; justify-content:space-between; background:var(--paper); position:relative; z-index:10; }
        .brand { display:flex; align-items:center; gap:11px; font-size:18px; font-weight:800; letter-spacing:.13em; }
        .brand-mark { display:grid; place-items:center; width:34px; height:34px; color:var(--paper); background:var(--pine); border-radius:50%; font-family:Georgia,serif; font-style:italic; font-size:21px; letter-spacing:0; }
        .brand-light { font-weight:400; }
        .nav-links { display:flex; gap:34px; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; }
        .nav-links a:hover { color:var(--rust); }
        .button { display:inline-flex; justify-content:space-between; align-items:center; gap:38px; padding:18px 22px; background:var(--rust); color:white; text-transform:uppercase; font-size:12px; font-weight:800; letter-spacing:.14em; transition:.2s; }
        .button:hover { filter:brightness(.92); transform:translateY(-2px); }
        .button-small { padding:14px 18px; gap:24px; }
        .button-cream { color:var(--ink); background:var(--cream); }
        .hero { min-height:720px; height:calc(100vh - 88px); position:relative; color:white; overflow:hidden; }
        .hero-image { height:100%; object-fit:cover; object-position:center; }
        .hero-shade { position:absolute; inset:0; background:linear-gradient(90deg,rgba(9,31,25,.86) 0%,rgba(9,31,25,.52) 47%,rgba(9,31,25,.08) 75%), linear-gradient(0deg,rgba(9,31,25,.35),transparent 45%); }
        .hero-content { position:absolute; left:8vw; top:50%; transform:translateY(-50%); max-width:720px; }
        .eyebrow { margin:0 0 28px; font-size:11px; font-weight:800; letter-spacing:.2em; text-transform:uppercase; color:var(--rust); }
        .eyebrow.light { color:#d5cdbb; }
        h1,h2,blockquote { font-family:Georgia, 'Times New Roman', serif; font-weight:400; }
        h1 { font-size:clamp(64px,8vw,118px); line-height:.86; letter-spacing:-.055em; margin:0; }
        h1 em,.market h2 em,.final-cta em { color:#d8d0bd; font-weight:400; }
        .hero-copy { max-width:510px; margin:32px 0; font-family:Georgia,serif; font-size:20px; line-height:1.55; color:rgba(255,255,255,.86); }
        .hero-signature { position:absolute; right:5vw; bottom:40px; display:flex; flex-direction:column; align-items:flex-end; letter-spacing:.17em; font-size:12px; }
        .hero-signature small { margin-top:7px; opacity:.7; font-size:9px; }
        .proof-bar { min-height:150px; padding:0 7vw; display:grid; grid-template-columns:1fr 1fr 1.25fr; background:var(--cream); border-bottom:1px solid var(--line); }
        .proof-bar>div { display:flex; align-items:center; gap:22px; padding:30px 4vw; border-right:1px solid var(--line); }
        .proof-bar>div:first-child { padding-left:0; }
        .proof-bar>div:last-child { border:0; }
        .proof-bar strong { font-family:Georgia,serif; font-size:42px; font-weight:400; color:var(--rust); }
        .proof-bar span { text-transform:uppercase; font-size:10px; line-height:1.6; letter-spacing:.13em; font-weight:700; }
        .intro { padding:140px 8vw; display:grid; grid-template-columns:.82fr 1.18fr; gap:10vw; align-items:center; }
        .portrait-wrap { position:relative; }
        .portrait-frame { background:var(--sage); padding:34px 34px 0; }
        .portrait-frame img { height:530px; object-fit:cover; object-position:top; filter:saturate(.75); }
        .portrait-note { position:absolute; left:-28px; bottom:-34px; width:155px; height:155px; display:grid; place-items:center; text-align:center; border-radius:50%; color:var(--cream); background:var(--rust); text-transform:uppercase; line-height:1.5; font-size:10px; font-weight:800; letter-spacing:.14em; transform:rotate(-7deg); }
        .intro h2,.service h2,.faq h2 { max-width:700px; margin:0 0 32px; font-size:clamp(45px,5vw,76px); line-height:1.04; letter-spacing:-.04em; }
        .lead { font-family:Georgia,serif; font-size:20px; line-height:1.65; max-width:680px; color:#53615b; }
        .rule { border-top:1px solid var(--line); margin:42px 0 14px; }
        .expertise-list>div { display:grid; grid-template-columns:48px 1fr; gap:20px; padding:19px 0; border-bottom:1px solid var(--line); }
        .expertise-list span { color:var(--rust); font-size:10px; font-weight:800; }
        .expertise-list p { margin:0; line-height:1.55; color:#56635e; }
        .expertise-list b { color:var(--ink); }
        .text-link { display:inline-flex; gap:28px; border-bottom:1px solid var(--ink); margin-top:34px; padding-bottom:8px; text-transform:uppercase; font-size:11px; letter-spacing:.15em; font-weight:800; }
        .market { background:var(--pine); color:white; padding:130px 7vw; }
        .market-head { display:flex; justify-content:space-between; align-items:end; gap:80px; margin-bottom:70px; }
        .market-head h2 { font-size:clamp(54px,6vw,88px); line-height:.95; letter-spacing:-.045em; margin:0; }
        .market-head>p { max-width:460px; color:#bdc9c3; line-height:1.7; margin:0 0 8px; }
        .chart-grid { display:grid; grid-template-columns:1.35fr .85fr; gap:24px; }
        .chart-grid figure { margin:0; background:white; color:var(--ink); }
        .chart-grid figure img { object-fit:contain; background:#fff; }
        .chart-main img { height:390px; }
        .chart-side img { height:270px; }
        figcaption { padding:20px 24px; display:flex; justify-content:space-between; align-items:center; }
        figcaption span,.market-card-label { font-size:9px; letter-spacing:.16em; text-transform:uppercase; color:#738079; font-weight:800; }
        figcaption b { font-family:Georgia,serif; font-size:17px; font-weight:400; }
        .market-card { padding:48px; background:var(--rust); grid-column:2; color:white; }
        .market-card-label { color:#f3cabe; }
        .market-card h3 { font-family:Georgia,serif; font-size:33px; line-height:1.1; font-weight:400; margin:18px 0; }
        .market-card p { line-height:1.6; color:#f5d8d0; font-size:14px; }
        .market-card .button { margin-top:12px; }
        .service { display:grid; grid-template-columns:1fr 1fr; min-height:760px; }
        .values-art { background:#d3d9d0; display:grid; place-items:center; padding:8vw; }
        .values-art img { max-width:470px; box-shadow:0 25px 65px rgba(20,40,33,.2); }
        .service-copy { padding:10vw 9vw; background:var(--cream); }
        blockquote { font-size:clamp(37px,4vw,58px); line-height:1.1; letter-spacing:-.035em; margin:0 0 32px; }
        .service-copy>p:not(.eyebrow) { color:#5d6964; line-height:1.7; }
        .service-copy ul { list-style:none; padding:20px 0 0; }
        .service-copy li { padding:14px 0 14px 25px; border-bottom:1px solid var(--line); position:relative; font-size:13px; font-weight:700; }
        .service-copy li:before { content:'✓'; position:absolute; left:0; color:var(--rust); }
        .guide { display:grid; grid-template-columns:1fr 1fr; background:#122c25; color:white; }
        .guide-image { position:relative; min-height:860px; }
        .guide-image>img { height:100%; object-fit:cover; }
        .guide-image>span { position:absolute; left:35px; bottom:35px; font-size:9px; line-height:1.6; letter-spacing:.15em; }
        .guide-copy { padding:9vw 8vw 7vw; }
        .guide-copy>h2 { font-family:Georgia,serif; font-size:clamp(52px,6vw,84px); line-height:.98; font-weight:400; letter-spacing:-.04em; margin:0 0 32px; }
        .guide-copy>p:not(.eyebrow) { max-width:540px; color:#afc0ba; line-height:1.75; }
        .guide-bottom { display:grid; grid-template-columns:180px 1fr; gap:32px; align-items:end; margin-top:70px; padding-top:34px; border-top:1px solid rgba(255,255,255,.2); }
        .guide-bottom img { height:235px; object-fit:cover; }
        .guide-bottom span { color:#9caaa5; font-size:9px; text-transform:uppercase; letter-spacing:.15em; }
        .guide-bottom h3 { font-family:Georgia,serif; font-size:28px; line-height:1.1; font-weight:400; margin:12px 0 28px; }
        .faq { padding:140px 8vw; display:grid; grid-template-columns:.8fr 1.2fr; gap:11vw; }
        .mini-landscape { width:270px; margin-top:60px; padding:12px; background:var(--cream); transform:rotate(-2deg); }
        .mini-landscape img { height:150px; object-fit:cover; }
        details { border-top:1px solid var(--line); padding:25px 0; }
        details:last-child { border-bottom:1px solid var(--line); }
        summary { display:flex; justify-content:space-between; gap:30px; cursor:pointer; list-style:none; font-family:Georgia,serif; font-size:22px; }
        summary::-webkit-details-marker { display:none; }
        summary span { font-family:Arial,sans-serif; color:var(--rust); font-size:26px; font-weight:300; transition:.2s; }
        details[open] summary span { transform:rotate(45deg); }
        details p { color:#65716c; line-height:1.7; max-width:620px; padding-right:40px; }
        .final-cta { padding:130px 20px; text-align:center; background:var(--rust); color:white; }
        .final-cta>img { width:150px; height:62px; object-fit:contain; margin:0 auto 42px; mix-blend-mode:multiply; }
        .final-cta h2 { margin:0 0 42px; font-family:Georgia,serif; font-size:clamp(58px,7vw,100px); line-height:.9; letter-spacing:-.05em; font-weight:400; }
        .contact-line { margin:35px 0 0; font-size:10px; letter-spacing:.14em; text-transform:uppercase; }
        footer { padding:55px 6vw; background:#0c211b; color:#a9b7b1; display:grid; grid-template-columns:1.5fr 1fr .7fr; gap:50px; align-items:end; font-size:10px; line-height:1.8; letter-spacing:.08em; text-transform:uppercase; }
        .footer-brand { color:white; }
        @media (max-width: 900px) {
          .nav { height:72px; padding:0 20px; }
          .nav-links { display:none; }
          .nav .button { font-size:0; gap:0; width:46px; height:46px; padding:0; justify-content:center; }
          .nav .button span { font-size:16px; }
          .hero { height:760px; min-height:0; }
          .hero-content { left:24px; right:24px; top:44%; }
          .hero-copy { font-size:17px; }
          .hero-signature { right:20px; bottom:24px; }
          .proof-bar { grid-template-columns:1fr; padding:0 24px; }
          .proof-bar>div { border-right:0; border-bottom:1px solid var(--line); padding:24px 0; }
          .proof-bar>div:last-child { border-bottom:0; }
          .intro { padding:90px 24px; grid-template-columns:1fr; gap:80px; }
          .portrait-frame { padding:22px 22px 0; }
          .portrait-frame img { height:450px; }
          .portrait-note { left:-8px; }
          .market { padding:90px 24px; }
          .market-head { display:block; }
          .market-head>p { margin-top:32px; }
          .chart-grid { grid-template-columns:1fr; }
          .chart-main img,.chart-side img { height:auto; min-height:250px; }
          .market-card { grid-column:auto; padding:38px 28px; }
          .service,.guide { grid-template-columns:1fr; }
          .values-art { padding:80px 40px; }
          .service-copy,.guide-copy { padding:90px 24px; }
          .guide-image { min-height:520px; }
          .guide-bottom { grid-template-columns:130px 1fr; gap:20px; }
          .guide-bottom img { height:190px; }
          .faq { padding:90px 24px; grid-template-columns:1fr; gap:70px; }
          .mini-landscape { margin-top:35px; }
          footer { grid-template-columns:1fr; gap:20px; align-items:start; }
        }
        @media (max-width: 480px) {
          h1 { font-size:58px; }
          .proof-bar strong { font-size:34px; }
          .portrait-frame img { height:360px; }
          .guide-bottom { grid-template-columns:1fr; }
          .guide-bottom img { width:140px; }
          .final-cta { padding:90px 20px; }
        }
      `}</style>
    </main>
  );
}
