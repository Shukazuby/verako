import Link from "next/link";
import { PageHeading } from "@/components/editorial";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "Shipping & Returns",
  "VÉRAKO UK delivery rates and returns information.",
);
export default function Page() {
  return (
    <>
      <PageHeading label="Customer care" title="Shipping & returns." />
      <section className="section policy">
        <article>
          <h2>UK delivery</h2>
          <p>
            Standard UK delivery costs £5 and is free on orders of £120 or more.
            Estimated delivery is 2–4 working days after dispatch.
          </p>
        </article>
        <article>
          <h2>Returns</h2>
          <p>
            Request a return within 28 days of delivery. Keep the garment unworn
            with its original tags. Contact customer care with your order
            reference to get return instructions.
          </p>
        </article>
        <article>
          <h2>Demo orders</h2>
          <p>
            The storefront uses a demonstration checkout. Demo orders generate a
            reference and do not ship.
          </p>
          <Link className="text-link" href="/contact">
            Contact customer care
          </Link>
        </article>
      </section>
    </>
  );
}
