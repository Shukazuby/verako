import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { campaign, products } from "@/lib/catalog";
import { seo } from "@/lib/seo";
import { CampaignHeroPhoto, Photo } from "@/components/photo";
import { HeroCarousel } from "@/components/hero-carousel";
import { HeroTitle, Manifesto, ParallaxPhoto } from "@/components/motion";
import { ScrollCampaign } from "@/components/scroll-campaign";
import { LookGallery, SectionHeading } from "@/components/editorial";
import { ProductGrid } from "@/components/shop";
import { Newsletter } from "@/components/chrome";

export const metadata = seo(
  "Built for the Streets",
  "London streets. Nigerian roots. Discover Concrete Culture, the first VÉRAKO drop.",
);
const essentials = [
  ["Hoodies", "/shop/hoodies", "stairs"],
  ["Outerwear", "/shop/outerwear", "night"],
  ["Bottoms", "/shop/bottoms", "utility"],
  ["Everyday essentials", "/shop/t-shirts", "uniform"],
];

export default function Home() {
  return (
    <ScrollCampaign>
      <HeroCarousel
        photos={[
          <CampaignHeroPhoto key="campaign" />,
          <CampaignHeroPhoto key="runway" runway />,
        ]}
        footer={
          <>
            <a href="#essentials" aria-label="Scroll to explore the essentials">
              <ArrowDown size={16} /> Scroll to explore
            </a>
            <span className="hero-location">VÉRAKO · LDN / LOS</span>
          </>
        }
      >
        <div className="hero-content">
          <p className="label hero-label">
            <span className="signal" /> Drop 001{" "}
            <span className="hero-separator" /> Concrete Culture
          </p>
          <HeroTitle />
          <p className="hero-copy">
            London streets. Nigerian roots. No boundaries.
          </p>
          <Link className="button primary" href="/new-drops">
            Shop the drop <ArrowUpRight size={18} />
          </Link>
        </div>
      </HeroCarousel>
      <section className="section essentials" id="essentials">
        <SectionHeading
          label="The VÉRAKO wardrobe"
          title="Explore the essentials."
          href="/shop"
          action="Shop all"
        />
        <div className="essentials-grid">
          {essentials.map(([title, href, photo]) => (
            <Link key={href} className="essential" href={href}>
              <div data-scroll-frame>
                <Photo src={campaign(photo)} alt="" />
              </div>
              <h3>
                {title}
                <ArrowUpRight size={21} />
              </h3>
            </Link>
          ))}
        </div>
      </section>
      <section className="section latest">
        <SectionHeading
          label="Latest drop / 001"
          title="Concrete Culture."
          href="/collections/concrete-culture"
          action="Explore the collection"
        />
        <p>
          Heavyweight layers and relaxed silhouettes shaped by the streets of
          London and Lagos.
        </p>
        <ProductGrid
          items={[products[0], products[7], products[9], products[10]]}
        />
      </section>
      <Manifesto />
      <section className="outerwear editorial-cover">
        <ParallaxPhoto className="cover-image">
          <Photo
            src={campaign("night")}
            alt="Black puffer and gilet in a London night campaign"
            sizes="100vw"
          />
        </ParallaxPhoto>
        <div>
          <p className="label">Built for the elements</p>
          <h2>
            Cold streets.
            <br />
            Warm layers.
          </h2>
          <Link className="button primary" href="/shop/outerwear">
            Shop outerwear <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="section story-split">
        <div className="story-image" data-scroll-frame>
          <Photo
            src={campaign("uniform")}
            alt="Two models in matching heavyweight tracksuits"
          />
        </div>
        <div className="story-copy">
          <p className="label">Layers for every day</p>
          <h2>The everyday uniform.</h2>
          <p>
            Heavyweight cotton, room through the shoulders and a jogger that
            follows the line of the leg. Wear the pieces together or make them
            your own.
          </p>
          <Link className="text-link" href={`/product/${products[10].slug}`}>
            Shop the tracksuit set <ArrowUpRight size={16} />
          </Link>
          <Link className="text-link" href={`/product/${products[9].slug}`}>
            Shop the joggers <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="section story-split roots">
        <div className="story-image" data-scroll-frame>
          <Photo
            src={campaign("lagos")}
            alt="Young creatives walking through Lagos at dusk"
          />
        </div>
        <div className="story-copy">
          <p className="label">Lagos / London</p>
          <h2>Two cities. One rhythm.</h2>
          <p>
            From Lagos music studios to nights under London railway arches, our
            clothes come from the places where people make their own scene.
          </p>
          <Link className="text-link" href="/about">
            Our story <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="section look-preview">
        <SectionHeading
          label="Campaign editorial"
          title="On the streets."
          href="/lookbook"
          action="View full lookbook"
        />
        <LookGallery preview />
      </section>
      <Newsletter />
    </ScrollCampaign>
  );
}
