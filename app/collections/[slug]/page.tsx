import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { SectionHeading } from "@/components/editorial";
import { ProductGrid } from "@/components/shop";
import { campaign, collections, products } from "@/lib/catalog";
import { seo } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}
async function find(params: Props["params"]) {
  const { slug } = await params;
  const index = collections.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  return { collection: collections[index], index };
}
export async function generateMetadata({ params }: Props) {
  const { collection } = await find(params);
  return seo(collection.name, collection.text, campaign(collection.photo));
}
export default async function Page({ params }: Props) {
  const { collection, index } = await find(params);
  return (
    <>
      <section
        className={`collection-hero collection-${index}`}
        style={{ background: collection.tone }}
      >
        <div>
          <p className="label">
            <span className="signal" /> Drop {collection.number}
          </p>
          <h1>{collection.name}.</h1>
          <p>{collection.text}</p>
          <a href="#pieces" className="button primary">
            Shop the collection
          </a>
        </div>
        <div className="collection-photo">
          <Photo
            src={campaign(collection.photo)}
            alt={`${collection.name} campaign`}
            priority
          />
        </div>
      </section>
      <section className="section" id="pieces">
        <SectionHeading
          label={`Drop ${collection.number}`}
          title="The pieces."
        />
        <ProductGrid items={products.filter((p) => p.collection === index)} />
        <Link className="button outline more" href="/collections">
          All collections
        </Link>
      </section>
    </>
  );
}
