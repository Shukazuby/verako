import Link from "next/link";
import { PageHeading } from "@/components/editorial";
import { ContactForm } from "@/components/transactions";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "Contact",
  "Contact VÉRAKO about products, delivery and creative projects.",
);
export default function Page() {
  return (
    <>
      <PageHeading label="Customer care" title="Get in touch." />
      <section className="section cart-layout">
        <ContactForm />
        <aside className="order-summary">
          <h2>Customer care</h2>
          <p>
            For fit, fabrics, delivery or creative enquiries, choose a topic on
            the form. This demo saves messages on your device.
          </p>
          <Link className="text-link" href="/shipping-returns">
            Shipping & returns
          </Link>
        </aside>
      </section>
    </>
  );
}
