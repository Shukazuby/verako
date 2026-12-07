import { CollectionTiles, PageHeading } from "@/components/editorial";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "Collections",
  "Explore Concrete Culture, After Hours and Off the Grid from VÉRAKO.",
);
export default function Page() {
  return (
    <>
      <PageHeading
        label="VÉRAKO campaign archive"
        title="The collections."
        text="Heavyweight staples, after-dark layers and city utility."
      />
      <section className="section collection-section">
        <CollectionTiles />
      </section>
    </>
  );
}
