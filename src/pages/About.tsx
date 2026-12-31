import { Link } from "react-router-dom";
import { shop } from "../data/products";

export default function About() {
  return (
    <section className="container-page py-12">
      <h1 className="text-4xl">About {shop.name}</h1>
      <p className="mt-4 max-w-xl text-muted">
        We sell everyday provisions, plus packaging bags and bottles in all sizes, from our shop in {shop.area}.
      </p>
      <Link to="/products" className="btn btn-primary mt-6">Shop products</Link>
    </section>
  );
}