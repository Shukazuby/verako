import { PageHeading } from "@/components/editorial";
import { Checkout } from "@/components/transactions";
import { seo } from "@/lib/seo";
export const metadata = {
  ...seo("Checkout", "Complete your VÉRAKO demo order."),
  robots: { index: false },
};
export default function Page() {
  return (
    <>
      <PageHeading label="Demo order" title="Checkout." />
      <Checkout />
    </>
  );
}
