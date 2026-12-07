import Link from "next/link";
import { LookGallery, SectionHeading } from "@/components/editorial";
import { ScrollCampaign } from "@/components/scroll-campaign";
import { Photo } from "@/components/photo";
import { campaign } from "@/lib/catalog";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "Lookbook",
  "Shop the looks from the VÉRAKO Concrete Culture campaign.",
  campaign("group"),
);
export default function Page() {
  return (
    <ScrollCampaign>
      <section className="editorial-cover look-hero">
        <Photo
          src={campaign("group")}
          alt="VÉRAKO streetwear group editorial"
          priority
          sizes="100vw"
        />
        <div>
          <p className="label">
            <span className="signal" /> Campaign 001
          </p>
          <h1>
            Street
            <br />
            level.
          </h1>
          <p>The Concrete Culture lookbook.</p>
          <a className="button primary" href="#looks">
            Explore the looks
          </a>
        </div>
      </section>
      <section className="section" id="looks">
        <SectionHeading label="London / Lagos" title="In rotation." />
        <LookGallery />
      </section>
      <section className="look-spread">
        <div data-scroll-frame>
          <Photo
            src={campaign("portrait")}
            alt="Monochrome portrait in a bomber and beanie"
          />
        </div>
        <div data-scroll-frame>
          <Photo
            src={campaign("fabric")}
            alt="Close-up of metal zipper and technical nylon"
          />
        </div>
        <Link href="/collections/after-hours" className="button primary">
          Shop After Hours
        </Link>
      </section>
    </ScrollCampaign>
  );
}
