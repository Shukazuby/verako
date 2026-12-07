import { PageHeading } from "@/components/editorial";
import { Cart } from "@/components/transactions";
import { seo } from "@/lib/seo";
export const metadata = {
  ...seo("Shopping Bag", "Review your VÉRAKO shopping bag."),
  robots: { index: false },
};
export default function Page() {
  return (
    <>
      <PageHeading label="Your order" title="Shopping bag." />
      <Cart />
    </>
  );
}
