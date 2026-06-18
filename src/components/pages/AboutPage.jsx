import { Link } from "@tanstack/react-router";
import Layout from "../Layout";
import PageBanner from "../PageBanner";
import Breadcrumb from "../Breadcrumb";
import useScrollReveal from "../../hooks/useScrollReveal";

const TRUST = [
  { b: "FG", t: "Food-Grade Material", d: "FDA & FSSAI compliant inputs across categories." },
  { b: "BS", t: "Bulk Supply", d: "Reliable monthly volumes with planned dispatch." },
  { b: "CS", t: "Custom Sizes", d: "Tailored shapes, sizes and capacities on demand." },
  { b: "QC", t: "Quality Checked", d: "Batch-level testing with full traceability." },
];

export default function About() {
  useScrollReveal();
  return (
    <Layout>
      <PageBanner title="About Us" subtitle="Manufacturing food-grade packaging since 2009" />
      <Breadcrumb title="About Us" />

      <section className="section">
        <div className="container split reveal">
          <img src="/images/about-factory.jpg" alt="Factory floor" loading="lazy" />
          <div>
            <span className="eyebrow">Who We Are</span>
            <h2>Trusted manufacturer of food packaging solutions</h2>
            <p>
              FoodPack Industries is a dedicated manufacturer and supplier of
              food-grade boxes, containers, trays and custom packaging. With
              two production units and over 200 trained staff, we serve
              restaurants, cloud kitchens, bakeries and FMCG brands across the
              country.
            </p>
            <p>
              Our focus is simple — safe materials, consistent quality, and
              packaging that protects food from production floor to the
              customer&apos;s hand.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-grey">
        <div className="container grid grid-2">
          <div className="feature reveal">
            <div className="icon">◎</div>
            <h3>Our Mission</h3>
            <p>To deliver dependable, food-safe packaging that helps food businesses serve their customers with confidence — every order, every batch.</p>
          </div>
          <div className="feature reveal">
            <div className="icon">★</div>
            <h3>Our Vision</h3>
            <p>To be India&apos;s most trusted manufacturing partner for sustainable, high-performance food packaging across categories.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split reveal">
          <div>
            <span className="eyebrow">Manufacturing Expertise</span>
            <h2>Decades of experience in food-contact packaging</h2>
            <p>
              From injection-moulded containers to printed kraft boxes, our
              teams have built deep expertise across the materials and
              processes that food packaging demands. We invest continually in
              tooling, automation and operator training.
            </p>
            <ul className="card-features">
              <li>Injection moulding & thermoforming</li>
              <li>Offset and flexo printing</li>
              <li>Die-cutting and assembly</li>
              <li>Hygienic packing and warehousing</li>
            </ul>
          </div>
          <img src="https://images.unsplash.com/photo-1565098772267-60af42b81ef2?auto=format&fit=crop&w=1000&q=80" alt="Production line" loading="lazy" />
        </div>
      </section>

      <section className="section section-grey">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">Infrastructure</span>
            <h2>Two units. Built for scale and quality.</h2>
            <p>2,00,000+ sq ft of production and warehousing across our facilities.</p>
          </div>
          <div className="grid grid-3">
            <div className="card reveal"><div className="card-img"><img src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=800&q=80" alt="Unit 1" loading="lazy"/></div><div className="card-body"><h3>Unit 1 – Moulding</h3><p>Injection and thermoforming lines for containers and trays.</p></div></div>
            <div className="card reveal"><div className="card-img"><img src="https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=800&q=80" alt="Unit 2" loading="lazy"/></div><div className="card-body"><h3>Unit 2 – Printing</h3><p>Offset and flexo printing lines for boxes and labels.</p></div></div>
            <div className="card reveal"><div className="card-img"><img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" alt="Warehouse" loading="lazy"/></div><div className="card-body"><h3>Warehouse</h3><p>Organised storage with FIFO and dispatch readiness.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">Why Customers Trust Us</span>
            <h2>Built on four core promises</h2>
          </div>
          <div className="trust-grid">
            {TRUST.map((t) => (
              <div className="trust reveal" key={t.t}>
                <div className="badge">{t.b}</div>
                <h3>{t.t}</h3>
                <p>{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <h2>Partner with a reliable packaging manufacturer</h2>
          <p>Get product samples and a custom quote tailored to your business.</p>
          <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
        </div>
      </section>
    </Layout>
  );
}
