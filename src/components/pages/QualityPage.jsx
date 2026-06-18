import { Link } from "@tanstack/react-router";
import Layout from "../Layout";
import PageBanner from "../PageBanner";
import Breadcrumb from "../Breadcrumb";
import useScrollReveal from "../../hooks/useScrollReveal";

const Q = [
  { t: "Food-Grade Materials", d: "Only virgin, FDA / FSSAI compliant polymers and certified kraft enter our production lines.",
    img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=400&q=80" },
  { t: "Hygiene Standards", d: "Dedicated food-contact zones, sanitised tooling, gloved handling and audited cleaning routines.",
    img: "https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=400&q=80" },
  { t: "Quality Testing", d: "Dimensional accuracy, migration, leak, drop and load tests performed on every production batch.",
    img: "/images/quality-testing.jpg" },
  { t: "Packaging Durability", d: "Designed for stacking, transit shocks and refrigeration without warping or cracking.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80" },
  { t: "Eco-Friendly Options", d: "Biodegradable, compostable and recyclable variants available across most product lines.",
    img: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=400&q=80" },
  { t: "Batch Traceability", d: "Each batch is logged with raw material lot, machine, shift and operator data for full traceability.",
    img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=400&q=80" },
];

export default function Quality() {
  useScrollReveal();
  return (
    <Layout>
      <PageBanner title="Quality & Safety" subtitle="Food safety is a process, not a promise" />
      <Breadcrumb title="Quality & Safety" />

      <section className="section">
        <div className="container split reveal">
          <img className="reveal left" src="/images/quality-testing.jpg" alt="Lab quality testing" loading="lazy" />
          <div className="reveal right">
            <span className="eyebrow">Our Standards</span>
            <h2>Engineered to keep food safe and customers confident</h2>
            <p>Every product we ship is built on food-grade inputs, audited hygiene practices and batch-level testing. We hold ourselves to the standards our customers&apos; brands depend on.</p>
            <Link to="/contact" className="btn btn-secondary">Request Test Reports</Link>
          </div>
        </div>
      </section>

      <section className="section section-grey">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">What We Test</span>
            <h2>Six pillars of food-safe packaging</h2>
          </div>
          <div className="q-grid">
            {Q.map((q, i) => (
              <div className={`q-item reveal delay-${(i % 4) + 1}`} key={q.t}>
                <div className="q-img"><img src={q.img} alt={q.t} loading="lazy" /></div>
                <div className="q-body">
                  <h3>{q.t}</h3>
                  <p>{q.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">Certifications</span>
            <h2>Compliance you can verify</h2>
            <p>We maintain documentation aligned to leading food-contact and quality standards.</p>
          </div>
          <div className="grid grid-4">
            {["ISO 9001", "FSSAI", "FDA Aligned", "BRC Ready"].map((c, i) => (
              <div className={`trust reveal delay-${(i % 4) + 1}`} key={c}>
                <div className="badge float">✓</div>
                <h3>{c}</h3>
                <p>Certification placeholder</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <h2>Request our compliance documentation</h2>
          <p>We&apos;re happy to share material certificates and test reports with verified buyers.</p>
          <Link to="/contact" className="btn btn-primary">Contact Quality Team</Link>
        </div>
      </section>
    </Layout>
  );
}
