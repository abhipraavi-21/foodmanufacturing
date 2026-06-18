import { Link } from "@tanstack/react-router";
import Layout from "../Layout";
import useScrollReveal from "../../hooks/useScrollReveal";

const CATS = [
  { title: "Food Boxes", img: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=800&q=80", desc: "Sturdy printed food boxes for restaurants and delivery brands." },
  { title: "Plastic Containers", img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80", desc: "Leak-proof food-grade containers in multiple capacities." },
  { title: "Meal Trays", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80", desc: "Compartment trays for caterers, airlines and cloud kitchens." },
  { title: "Bakery Boxes", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80", desc: "Window cake and pastry boxes with premium finish." },
  { title: "Takeaway Containers", img: "https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=800&q=80", desc: "Microwave-safe takeaway tubs with airtight lids." },
  { title: "Disposable Packaging", img: "/images/disposable-packaging.svg", desc: "Eco-friendly disposable plates, bowls and cutlery." },
];

const FEATURES = [
  { i: "✓", t: "100% Food-Grade Materials", d: "Virgin polymers and FDA-compliant kraft, certified safe for direct food contact." },
  { i: "⚙", t: "In-House Manufacturing", d: "Owned moulding, printing and assembly lines for full quality control." },
  { i: "📦", t: "Bulk Capacity", d: "Production capacity of 2M+ units per month with reliable lead times." },
  { i: "✎", t: "Custom Sizes & Branding", d: "Tailored sizes, shapes, colours and printed branding to match your product." },
  { i: "♻", t: "Eco-Friendly Range", d: "Biodegradable and recyclable options available across categories." },
  { i: "🚚", t: "Pan-India Dispatch", d: "Organised warehousing and logistics for on-time delivery, every order." },
];

export default function Home() {
  useScrollReveal();
  return (
    <Layout>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <span className="eyebrow fade-up" style={{ color: "#cdebd9" }}>Food Packaging · Manufacturing Units</span>
          <h1 className="fade-up d1">Reliable Food Packaging & Container Manufacturing Solutions</h1>
          <p className="fade-up d2">
            Food-grade, durable, and fully customisable packaging — boxes,
            containers, trays and disposable solutions manufactured in our own
            ISO-compliant production units.
          </p>
          <div className="hero-actions fade-up d3">
            <Link to="/products" className="btn btn-primary">View Products</Link>
            <Link to="/contact" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-sm">
        <div className="container">
          <div className="stats">
            <div className="stat"><div className="num">15+</div><div className="label">Years of Manufacturing</div></div>
            <div className="stat"><div className="num">2M+</div><div className="label">Units / Month Capacity</div></div>
            <div className="stat"><div className="num">500+</div><div className="label">B2B Clients Served</div></div>
            <div className="stat"><div className="num">100%</div><div className="label">Food-Grade Compliance</div></div>
          </div>
        </div>
      </section>

      {/* Product categories */}
      <section className="section section-grey">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">Our Range</span>
            <h2>Packaging Built for Every Food Business</h2>
            <p>From quick-service restaurants to FMCG brands, we manufacture the full spectrum of food packaging.</p>
          </div>
          <div className="grid grid-3">
            {CATS.map((c) => (
              <div className="card reveal" key={c.title}>
                <div className="card-img"><img src={c.img} alt={c.title} loading="lazy" /></div>
                <div className="card-body">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <Link to="/products" className="btn btn-outline-dark">Learn more</Link>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <Link to="/products" className="btn btn-secondary">See all products</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">Why Choose Us</span>
            <h2>Built on Quality, Capacity and Trust</h2>
          </div>
          <div className="grid grid-3">
            {FEATURES.map((f) => (
              <div className="feature reveal" key={f.t}>
                <div className="icon">{f.i}</div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing capability */}
      <section className="section section-grey">
        <div className="container split reveal">
          <img src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80" alt="Manufacturing unit" loading="lazy" />
          <div>
            <span className="eyebrow">Manufacturing Capability</span>
            <h2>Modern Production Units. Consistent Output.</h2>
            <p>
              Our plants run injection moulding, thermoforming, offset printing
              and automated die-cutting lines. Dedicated food-grade zones,
              hygiene protocols and trained operators ensure consistent quality
              from raw material to dispatch.
            </p>
            <ul className="card-features">
              <li>Multi-cavity moulding for high-volume runs</li>
              <li>Inline printing and lamination</li>
              <li>Automated quality checkpoints</li>
              <li>2,00,000+ sq ft production floor</li>
            </ul>
            <Link to="/process" className="btn btn-secondary">See our process</Link>
          </div>
        </div>
      </section>

      {/* Quality assurance */}
      <section className="section">
        <div className="container split reveal">
          <div>
            <span className="eyebrow">Quality Assurance</span>
            <h2>Food-Safe by Design, Every Single Batch</h2>
            <p>
              Every batch is tested for food-contact safety, dimensional
              accuracy, drop strength and seal integrity. We work to ISO and
              FSSAI-aligned standards, with full traceability across raw
              material lots.
            </p>
            <ul className="card-features">
              <li>FDA / FSSAI compliant materials</li>
              <li>Migration & leak testing</li>
              <li>Hygienic packing in dust-free zones</li>
              <li>Batch-level traceability</li>
            </ul>
            <Link to="/quality" className="btn btn-secondary">Quality & Safety</Link>
          </div>
          <img src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80" alt="Quality testing" loading="lazy" />
        </div>
      </section>

      {/* Industries */}
      <section className="section section-green">
        <div className="container">
          <div className="section-title reveal">
            <span className="eyebrow">Industries We Serve</span>
            <h2>Trusted across the food value chain</h2>
          </div>
          <div className="chips">
            {["Restaurants","Cloud Kitchens","Bakeries","Caterers","FMCG Brands","QSR Chains","Sweet Shops","Dairy","Frozen Foods","Hotels","Airlines","Retail Chains"].map((x)=>(
              <span className="chip" key={x}>{x}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-strip">
        <div className="container">
          <h2>Need custom packaging for your brand?</h2>
          <p>Tell us your product, quantity and timeline. Our team will share samples, pricing and lead time within 24 hours.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/contact" className="btn btn-primary">Request a Quote</Link>
            <Link to="/products" className="btn btn-outline">Browse Products</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
