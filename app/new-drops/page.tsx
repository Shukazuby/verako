import Link from "next/link";
import { PageHeading, SectionHeading } from "@/components/editorial";
import { Photo } from "@/components/photo";
import { ProductGrid } from "@/components/shop";
import { campaign, collections, products } from "@/lib/catalog";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "New Drops",
  "Drop 001 brings the first Concrete Culture pieces to VÉRAKO.",
);
export default function Page() {
  return (
    <>
      <PageHeading
        label="New drops / 001"
        title="Concrete Culture."
        text={collections[0].text}
      />
      <section className="drop-cover">
        <Photo
          src={campaign("group")}
          alt="Concrete Culture models under a London flyover"
          priority
          sizes="100vw"
        />
      </section>
      <section className="section">
        <SectionHeading label="Available now" title="Shop the release." />
        <ProductGrid items={products.filter((p) => p.collection === 0)} />
        <Link className="button outline more" href="/collections">
          View all collections
        </Link>
      </section>
    </>
  );
}
