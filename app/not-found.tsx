import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell not-found">
      <p className="eyebrow">404 — NOT FOUND</p>
      <h1>That item has sailed away.</h1>
      <p>We couldn&apos;t find the product you were looking for.</p>
      <Link className="back-link" href="/">
        Browse all products
      </Link>
    </main>
  );
}
