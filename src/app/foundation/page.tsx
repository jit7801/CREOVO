import { Badge, ButtonLink, Eyebrow, Surface } from "@/components/ui/primitives";

const principles = [
  { number: "01", title: "Built for the work.", body: "A visual language that puts creative work first, with room for every detail to breathe." },
  { number: "02", title: "Clear by design.", body: "Thoughtful hierarchy and familiar patterns make complex work feel considered and straightforward." },
  { number: "03", title: "Made for both sides.", body: "Distinct spaces for clients and creatives, connected by a shared foundation of trust." },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="CREOVO, back to top"><span className="brand-mark" aria-hidden="true">✳</span> CREOVO<span className="wordmark-dot">.</span></a>
        <nav aria-label="Page navigation"><a href="#principles">Our principles</a><a href="#foundation">The foundation</a></nav>
        <Badge tone="accent">Phase 01 / Foundation</Badge>
      </header>
      <main id="main">
        <section className="hero wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <Eyebrow>A space for creative work</Eyebrow>
            <h1 id="hero-title">Good work<br /><span>deserves a</span><br />better place<span className="accent">.</span></h1>
            <p className="hero-description">A more thoughtful home for the people who make things, and the people who need them made.</p>
            <div className="hero-actions"><ButtonLink href="#principles">Explore the foundation <span aria-hidden="true">↗</span></ButtonLink><span className="hero-caption">CREOVO is taking shape.<br />This is our design foundation.</span></div>
          </div>
          <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core"><span>✳</span></div><span className="art-label art-label-top">FORM / 001</span><span className="art-label art-label-bottom">CREATIVE ENERGY<br />IN MOTION</span><span className="art-cross">+</span></div>
          <div className="hero-bottom"><span>INDEPENDENT CREATIVITY, CONNECTED</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>
        <section id="principles" className="section wrap" aria-labelledby="principles-title">
          <div className="section-intro"><div><Eyebrow>What guides us</Eyebrow><h2 id="principles-title">A little more<br /><em>considered.</em></h2></div><p>The best creative partnerships start with the right space. We&apos;re building ours with intention, from the first pixel.</p></div>
          <div className="principle-grid">{principles.map((item) => <Surface className="principle-card" key={item.number}><span className="card-number">{item.number} /</span><div className="card-symbol" aria-hidden="true">✳</div><h3>{item.title}</h3><p>{item.body}</p></Surface>)}</div>
        </section>
        <section id="foundation" className="section wrap foundation" aria-labelledby="foundation-title">
          <div className="foundation-heading"><Eyebrow>Design system / 01</Eyebrow><h2 id="foundation-title">The details make<br /><em>the difference.</em></h2><p>A flexible visual system for creative discovery and the work that follows.</p></div>
          <Surface className="system-panel"><div className="panel-header"><span>THE CREOVO SYSTEM</span><span>01 — 04</span></div><div className="system-row"><span>01 / PALETTE</span><div className="swatches" aria-label="Foundation color palette"><i className="swatch swatch-dark" /><i className="swatch swatch-surface" /><i className="swatch swatch-light" /><i className="swatch swatch-accent" /></div></div><div className="system-row"><span>02 / TYPOGRAPHY</span><strong>Made to create<span className="accent">.</span></strong></div><div className="system-row"><span>03 / STATUS</span><div className="badge-row"><Badge>In progress</Badge><Badge tone="success">Ready</Badge></div></div><div className="system-row"><span>04 / INTERACTION</span><a className="text-link" href="#top">Back to top <span aria-hidden="true">↗</span></a></div></Surface>
        </section>
      </main>
      <footer className="site-footer wrap"><a className="wordmark" href="#top"><span className="brand-mark" aria-hidden="true">✳</span> CREOVO<span className="wordmark-dot">.</span></a><p>For the work worth making.</p><span>FOUNDATION / 2026</span></footer>
    </>
  );
}
