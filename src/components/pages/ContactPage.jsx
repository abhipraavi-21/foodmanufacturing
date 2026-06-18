import { useState } from "react";
import Layout from "../Layout";
import PageBanner from "../PageBanner";
import Breadcrumb from "../Breadcrumb";
import useScrollReveal from "../../hooks/useScrollReveal";

const initial = { name: "", phone: "", email: "", product: "", quantity: "", message: "" };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name";
  else if (v.name.trim().length > 80) e.name = "Name is too long";
  if (!/^[+\d\s()-]{7,20}$/.test(v.phone.trim())) e.phone = "Enter a valid phone number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter a valid email";
  if (!v.product) e.product = "Select a product";
  if (!v.quantity.trim()) e.quantity = "Enter a quantity";
  if (!v.message.trim()) e.message = "Please add a short message";
  else if (v.message.length > 1000) e.message = "Message is too long";
  return e;
}

export default function Contact() {
  useScrollReveal();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate(values);
    setErrors(er);
    if (Object.keys(er).length === 0) {
      setSent(true);
      setValues(initial);
      setTimeout(() => setSent(false), 6000);
    }
  };

  return (
    <Layout>
      <PageBanner title="Contact Us" subtitle="We'll respond with samples and pricing within 24 hours" />
      <Breadcrumb title="Contact Us" />

      <section className="section">
        <div className="container contact-grid">
          <form className="form" onSubmit={onSubmit} noValidate>
            <h2 style={{ marginBottom: 18 }}>Send an Enquiry</h2>
            {sent && <div className="success">✓ Thank you! Your enquiry has been received. Our team will get back to you shortly.</div>}

            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Name *</label>
                <input id="name" name="name" type="text" value={values.name} onChange={onChange} placeholder="Your full name" />
                {errors.name && <span className="err">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="phone">Phone *</label>
                <input id="phone" name="phone" type="tel" value={values.phone} onChange={onChange} placeholder="+91 9XXXXXXXXX" />
                {errors.phone && <span className="err">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="email">Email *</label>
                <input id="email" name="email" type="email" value={values.email} onChange={onChange} placeholder="you@company.com" />
                {errors.email && <span className="err">{errors.email}</span>}
              </div>
              <div className="field">
                <label htmlFor="product">Product Requirement *</label>
                <select id="product" name="product" value={values.product} onChange={onChange}>
                  <option value="">Select a product</option>
                  <option>Food Boxes</option>
                  <option>Plastic Containers</option>
                  <option>Meal Trays</option>
                  <option>Bakery Boxes</option>
                  <option>Takeaway Containers</option>
                  <option>Disposable Packaging</option>
                  <option>Storage Containers</option>
                  <option>Custom Packaging</option>
                </select>
                {errors.product && <span className="err">{errors.product}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="quantity">Quantity *</label>
              <input id="quantity" name="quantity" type="text" value={values.quantity} onChange={onChange} placeholder="e.g. 10,000 units / month" />
              {errors.quantity && <span className="err">{errors.quantity}</span>}
            </div>

            <div className="field">
              <label htmlFor="message">Message *</label>
              <textarea id="message" name="message" rows="5" value={values.message} onChange={onChange} placeholder="Sizes, branding, timeline, delivery location..." />
              {errors.message && <span className="err">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Submit Enquiry</button>
          </form>

          <div>
            <div className="info-card">
              <h3>Head Office & Unit 1</h3>
              <p>Plot 42, Industrial Area Phase II,<br/>Manufacturing Hub, IN 110001</p>
            </div>
            <div className="info-card">
              <h3>Sales</h3>
              <p>+91 98000 00000<br/>sales@foodpack.example</p>
            </div>
            <div className="info-card">
              <h3>WhatsApp</h3>
              <p>
                <a style={{ color: "var(--deep-green)", fontWeight: 600 }}
                   href="https://wa.me/919800000000" target="_blank" rel="noopener noreferrer">
                  Chat with us on WhatsApp →
                </a>
              </p>
            </div>
            <iframe
              className="map-frame"
              title="Location map"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.05%2C28.40%2C77.45%2C28.75&layer=mapnik"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
