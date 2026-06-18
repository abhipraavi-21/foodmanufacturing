import { Link } from "@tanstack/react-router";

export default function Breadcrumb({ title }) {
  return (
    <div className="breadcrumb">
      <div className="container">
        <Link to="/">Home</Link>
        <span className="sep">/</span>
        <span>{title}</span>
      </div>
    </div>
  );
}
