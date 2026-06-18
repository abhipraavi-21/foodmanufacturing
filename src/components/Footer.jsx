import { Link } from "@tanstack/react-router";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>FoodPack Industries</h4>
            <p>
              Manufacturer and supplier of food-grade boxes, containers, trays
              and custom packaging solutions for bakeries, restaurants, cloud
              kitchens and FMCG brands.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/products">Products</Link>
            <Link to="/process">Manufacturing</Link>
            <Link to="/quality">Quality & Safety</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>Products</h4>
            <Link to="/products">Food Boxes</Link>
            <Link to="/products">Plastic Containers</Link>
            <Link to="/products">Meal Trays</Link>
            <Link to="/products">Bakery Boxes</Link>
            <Link to="/products">Takeaway Packaging</Link>
            <Link to="/products">Custom Packaging</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <p>Plot 42, Industrial Area Phase II<br/>Manufacturing Hub, IN 110001</p>
            <p>+91 98000 00000<br/>sales@foodpack.example</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} FoodPack Industries. All rights reserved.</span>
          <span>Food-Grade · ISO Compliant · Bulk Supply</span>
        </div>
      </div>
    </footer>
  );
}
