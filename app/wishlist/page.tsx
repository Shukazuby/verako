import { PageHeading } from "@/components/editorial";
import { Wishlist } from "@/components/transactions";
import { seo } from "@/lib/seo";
export const metadata = {
  ...seo("Wishlist", "Your saved VÉRAKO pieces."),
  robots: { index: false },
};
export default function Page() {
  return (
    <>
      <PageHeading label="Saved pieces" title="Wishlist." />
      <Wishlist />
    </>
  );
}
