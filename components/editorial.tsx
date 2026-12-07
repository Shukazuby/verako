import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { campaign, collections, products } from "@/lib/catalog";
import { Photo } from "./photo";
import { CampaignGallery } from "./scroll-campaign";

export function PageHeading({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <header className="section page-heading">
      <p className="label">
        <span className="signal" /> {label}
      </p>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </header>
  );
}
export function SectionHeading({
  label,
  title,
  href,
  action,
}: {
  label: string;
  title: string;
  href?: string;
  action?: string;
}) {
  return (
    <header className="section-heading">
      <div>
        <p className="label">{label}</p>
        <h2>{title}</h2>
      </div>
      {href && (
        <Link className="text-link" href={href}>
          {action}
          <ArrowUpRight size={17} />
        </Link>
      )}
    </header>
  );
}
export function CollectionTiles() {
  return (
    <div className="collection-tiles">
      {collections.map((collection) => (
        <Link
          key={collection.slug}
          href={`/collections/${collection.slug}`}
          className="collection-tile"
          style={{ background: collection.tone }}
        >
          <Photo
            src={campaign(collection.photo)}
            alt={`VÉRAKO ${collection.name} campaign`}
          />
          <div>
            <p className="label">Drop {collection.number}</p>
            <h2>{collection.name}</h2>
            <p>{collection.text}</p>
          </div>
          <ArrowUpRight size={26} />
        </Link>
      ))}
    </div>
  );
}
export const looks = [
  { photo: "stairs", title: "Concrete layers", ids: [0, 8] },
  { photo: "night", title: "Last train", ids: [3, 4] },
  { photo: "utility", title: "Off the grid", ids: [5, 8] },
  { photo: "uniform", title: "The everyday uniform", ids: [10, 9] },
  { photo: "group", title: "Under the flyover", ids: [7, 1] },
  { photo: "portrait", title: "After dark", ids: [6, 13] },
];
export function LookGallery({ preview = false }: { preview?: boolean }) {
  return (
    <CampaignGallery>
      {(preview ? looks.slice(0, 4) : looks).map((look, i) => (
        <article key={look.photo}>
          <div className="look-image" data-scroll-frame>
            <Photo src={campaign(look.photo)} alt={look.title} />
          </div>
          <div className="look-meta">
            <div>
              <span className="label">
                Look {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{look.title}</h3>
            </div>
            <div>
              {look.ids.map((id) => (
                <Link
                  key={id}
                  className="text-link"
                  href={`/product/${products[id].slug}`}
                >
                  {products[id].name}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>
        </article>
      ))}
    </CampaignGallery>
  );
}
