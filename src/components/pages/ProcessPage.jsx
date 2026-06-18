import { Link } from "@tanstack/react-router";
import Layout from "../Layout";
import PageBanner from "../PageBanner";
import Breadcrumb from "../Breadcrumb";
import useScrollReveal from "../../hooks/useScrollReveal";

const STEPS = [
  {
    t: "Raw Material Selection",
    d: "We source virgin, food-grade polymers and certified kraft from approved suppliers. Every lot is verified for food-contact compliance before it enters the floor.",
    img: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&w=600&q=80",
  },
  {
    t: "Design & Moulding",
    d: "In-house design and tooling teams build custom moulds. Multi-cavity injection and thermoforming machines deliver consistent geometry at scale.",
    img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=600&q=80",
  },
  {
    t: "Production",
    d: "Automated production lines run 24x7 in segregated food-grade zones. Trained operators monitor every shift for output quality.",
    img: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=600&q=80",
  },
  {
    t: "Quality Checking",
    d: "Each batch passes dimensional, migration and drop-strength testing. Non-conforming units are isolated and reworked.",
    img: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=600&q=80",
  },
  {
    t: "Packing & Dispatch",
    d: "Finished goods are packed in hygienic, dust-free zones and dispatched from organised warehouses with full traceability.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Process() {
  useScrollReveal();
  return (
    <Layout>
      <PageBanner title="Manufacturing Process" subtitle="How we turn raw material into dependable food packaging" />
      <Breadcrumb title="Manufacturing Process" />

      <section className="section">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">Five-Stage Process</span>
            <h2>Quality controlled at every step</h2>
            <p>From raw polymer to packed pallet, every stage is monitored and documented.</p>
          </div>

          <div className="timeline">
            {STEPS.map((s, i) => (
              <div className={`tl-item reveal ${i % 2 === 0 ? "left" : "right"}`} key={s.t}>
                <div>
                  <h3>{String(i + 1).padStart(2, "0")}. {s.t}</h3>
                  <p>{s.d}</p>
                </div>
                <div className="tl-img"><img src={s.img} alt={s.t} loading="lazy" /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-grey">
        <div className="container split reveal">
          <img className="reveal left" src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80" alt="Production line" loading="lazy" />
          <div className="reveal right">
            <span className="eyebrow">Capacity & Reliability</span>
            <h2>Built for volume, tuned for consistency</h2>
            <p>Our production capacity exceeds 2 million units per month across categories, with planned shift schedules to handle peak-season demand without compromising lead times.</p>
            <ul className="card-features">
              <li>Multi-shift operations</li>
              <li>Real-time output tracking</li>
              <li>Preventive maintenance programme</li>
              <li>Trained, audited workforce</li>
            </ul>
            <Link to="/contact" className="btn btn-secondary">Discuss Your Order</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
