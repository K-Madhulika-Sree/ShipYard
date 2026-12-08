import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <Link className="brand" href="/">
          SHIPYARD
        </Link>
        <span className="header-note">Thoughtful goods for everyday</span>
      </header>

      <article className="product-detail">
        <Link className="back-link" href="/">
          ← All products
        </Link>
        <div
          className="detail-art"
          style={{ backgroundColor: product.color }}
          aria-hidden="true"
        >
          <span>{product.icon}</span>
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-description">{product.description}</p>
          <p className="material-label">Made with {product.material}</p>
        </div>
      </article>
      <footer className="site-footer">A little more considered.</footer>
    </main>
  );
}
