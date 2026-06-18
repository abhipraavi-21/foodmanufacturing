export default function PageBanner({ title, subtitle }) {
  return (
    <section className="page-banner">
      <div className="container">
        <h1 className="fade-up">{title}</h1>
        {subtitle && <p className="fade-up d1">{subtitle}</p>}
      </div>
    </section>
  );
}
