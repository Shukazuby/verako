import { PageHeading } from "@/components/editorial";
import { Shop } from "@/components/shop";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "Shop All",
  "Shop VÉRAKO streetwear, outerwear and everyday essentials.",
);
export default function Page() {
  return (
    <>
      <PageHeading
        label="The wardrobe"
        title="Shop all."
        text="Heavyweight essentials, functional layers and accessories."
      />
      <Shop />
    </>
  );
}
