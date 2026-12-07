import Link from "next/link";
import { PageHeading } from "@/components/editorial";
import { Manifesto } from "@/components/motion";
import { Photo } from "@/components/photo";
import { campaign } from "@/lib/catalog";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "About",
  "VÉRAKO is a London-based, Nigerian-rooted streetwear label.",
  campaign("lagos"),
);
export default function Page() {
  return (
    <>
      <PageHeading
        label="About VÉRAKO"
        title="Made between cities."
        text="Built for the streets. Defined by culture."
      />
      <section className="section story-split roots">
        <div className="story-image">
          <Photo
            src={campaign("lagos")}
            alt="Young creatives on a Lagos street"
            priority
          />
        </div>
        <div className="story-copy">
          <p className="label">Lagos / London</p>
          <h2>Where we come from.</h2>
          <p>
            VÉRAKO is a London streetwear label with Nigerian roots. We draw
            from the people making things on their own terms, from Lagos studios
            and listening rooms to nights under railway arches in London.
          </p>
          <p>
            Our clothes are cut with room to move. Heavy cotton holds its shape.
            Utility pockets earn their place. We work with a quiet palette so
            the person wearing each piece gets to decide how loud it is.
          </p>
          <Link className="text-link" href="/collections">
            Discover the collections
          </Link>
        </div>
      </section>
      <Manifesto />
    </>
  );
}
