import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { SectionHeading } from "@/components/editorial";
import { ProductGrid } from "@/components/shop";
import { products } from "@/lib/catalog";
import { seo } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}
async function find(params: Props["params"]) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return product;
}
export async function generateMetadata({ params }: Props) {
  const p = await find(params);
  return seo(p.name, p.description, p.images[0]);
}
export default async function Page({ params }: Props) {
  const product = await find(params);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    brand: { "@type": "Brand", name: "VÉRAKO" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "GBP",
      availability: "https://schema.org/InStock",
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <ProductDetail key={product.slug} product={product} />
      <section className="section related">
        <SectionHeading label="From the wardrobe" title="Wear it with." />
        <ProductGrid
          items={products
            .filter(
              (p) =>
                p.slug !== product.slug && p.collection === product.collection,
            )
            .slice(0, 4)}
        />
      </section>
    </>
  );
}
