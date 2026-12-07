import { notFound } from "next/navigation";
import { PageHeading } from "@/components/editorial";
import { Shop } from "@/components/shop";
import { categories, type Category } from "@/lib/catalog";
import { seo } from "@/lib/seo";
type Props = { params: Promise<{ category: string }> };
export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}
async function categoryFrom(params: Props["params"]) {
  const { category } = await params;
  if (!Object.hasOwn(categories, category)) notFound();
  return category as Category;
}
export async function generateMetadata({ params }: Props) {
  const category = await categoryFrom(params);
  return seo(
    categories[category],
    `Explore VÉRAKO ${categories[category].toLowerCase()}.`,
  );
}
export default async function Page({ params }: Props) {
  const category = await categoryFrom(params);
  return (
    <>
      <PageHeading label="Shop / The wardrobe" title={categories[category]} />
      <Shop category={category} />
    </>
  );
}
