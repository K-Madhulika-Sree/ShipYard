import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div
        className="product-art"
        style={{ backgroundColor: product.color }}
        aria-hidden="true"
      >
        <span>{product.icon}</span>
      </div>
      <div className="product-card-info">
        <div>
          <p className="product-category">{product.category}</p>
          <h2>{product.name}</h2>
        </div>
        <p className="product-price">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
}
