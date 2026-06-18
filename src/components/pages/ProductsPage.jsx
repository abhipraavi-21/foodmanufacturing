import { Link } from "@tanstack/react-router";
import Layout from "../Layout";
import PageBanner from "../PageBanner";
import Breadcrumb from "../Breadcrumb";
import useScrollReveal from "../../hooks/useScrollReveal";

const PRODUCTS = [
  {
    title: "Food Boxes",
    img: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=900&q=80",
    desc: "Printed kraft and corrugated food boxes for restaurants, QSR and delivery brands.",
    features: ["Grease-resistant lining", "Custom printing & sizes", "Stackable structure"],
  },
  {
    title: "Plastic Food Containers",
    img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80",
    desc: "Leak-proof food-grade plastic containers in multiple capacities and shapes.",
    features: ["Airtight seal", "Microwave-safe variants", "Reusable & recyclable"],
  },
  {
    title: "Meal Trays",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
    desc: "Compartment meal trays for caterers, airlines, hospitals and cloud kitchens.",
    features: ["2 / 3 / 5 compartment options", "Heat-resistant", "Lid-compatible"],
  },
  {
    title: "Bakery Boxes",
    img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80",
    desc: "Window cake, cookie and pastry boxes with premium print finishes.",
    features: ["PVC window options", "Custom brand printing", "Sturdy single-piece build"],
  },
  {
    title: "Takeaway Containers",
    img: "https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=900&q=80",
    desc: "Microwave-safe takeaway tubs with airtight lids for hot and cold food.",
    features: ["Spill-proof", "Stackable for transit", "Round & rectangular shapes"],
  },
  {
    title: "Disposable Packaging",
    img: "/images/disposable-packaging.svg",
    desc: "Disposable plates, bowls, cups and cutlery — eco-friendly options available.",
    features: ["Biodegradable variants", "Hygienic single-use", "Bulk packaging"],
  },
  {
    title: "Storage Containers",
    img: "https://images.unsplash.com/photo-1601001435957-74f0958a93c1?auto=format&fit=crop&w=900&q=80",
    desc: "Heavy-duty storage containers for kitchens, pantries and food processing units.",
    features: ["Food-grade plastic", "Industrial capacities", "Stackable & labelled"],
  },
  {
    title: "Custom Packaging",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80",
    desc: "Bespoke shapes, sizes, colours and printed packaging built to your brief.",
    features: ["Concept to dispatch", "Branding & printing", "Low-MOQ pilots available"],
  },
];

export default function Products() {
  useScrollReveal();
  return (
    <Layout>
      <PageBanner title="Our Products" subtitle="Food-grade packaging engineered for every food business" />
      <Breadcrumb title="Products" />

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {PRODUCTS.map((p) => (
              <div className="card reveal" key={p.title}>
                <div className="card-img"><img src={p.img} alt={p.title} loading="lazy" /></div>
                <div className="card-body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <ul className="card-features">
                    {p.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <Link to="/contact" className="btn btn-primary">Enquire Now</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <h2>Don&apos;t see exactly what you need?</h2>
          <p>We manufacture custom packaging from scratch — share your spec and we&apos;ll build it.</p>
          <Link to="/contact" className="btn btn-primary">Request Custom Quote</Link>
        </div>
      </section>
    </Layout>
  );
}
