import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section page-heading">
      <p className="label">404</p>
      <h1>Page not found.</h1>
      <Link className="button primary" href="/shop">
        Explore the shop
      </Link>
    </section>
  );
}
