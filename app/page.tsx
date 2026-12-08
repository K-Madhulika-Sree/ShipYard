import Link from "next/link";
import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

export default function Home() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <Link className="brand" href="/">
          SHIPYARD
        </Link>
        <span className="header-note">Thoughtful goods for everyday</span>
      </header>

      <section className="catalog">
        <p className="eyebrow">THE EVERYDAY COLLECTION</p>
        <h1>Good things, made to last.</h1>
        <p className="catalog-intro">
          A considered collection of useful, well-made essentials.
        </p>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <footer className="site-footer">A little more considered.</footer>
    </main>
  );
}
