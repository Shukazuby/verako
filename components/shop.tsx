"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, Plus, Search, SlidersHorizontal } from "lucide-react";
import {
  categories,
  colours,
  money,
  products,
  type Category,
  type Colour,
  type Product,
} from "@/lib/catalog";
import { Photo } from "./photo";
import { useStore } from "./store";

export function Swatches({
  product,
  selected,
  onSelect,
}: {
  product: Product;
  selected: Colour;
  onSelect: (colour: Colour) => void;
}) {
  return (
    <div className="swatches" aria-label="Colours">
      {product.variants.map((colour) => (
        <button
          key={colour}
          type="button"
          title={colour}
          aria-label={colour}
          aria-pressed={selected === colour}
          onClick={() => onSelect(colour)}
          style={{ "--swatch": colours[colour] } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
export function Save({ product }: { product: Product }) {
  const store = useStore();
  const saved = store.saved.includes(product.slug);
  return (
    <button
      type="button"
      className="icon save"
      aria-label={
        saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`
      }
      aria-pressed={saved}
      onClick={() => store.toggle(product.slug)}
    >
      <Heart size={18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
export function ProductCard({ product }: { product: Product }) {
  const store = useStore();
  const [colour, setColour] = useState(product.variants[0]);
  const [quick, setQuick] = useState(false);
  return (
    <article className="product-card">
      <div className="card-media">
        <Link
          href={`/product/${product.slug}`}
          className="card-photo"
          aria-label={product.name}
        >
          <Photo
            src={product.images[0]}
            alt={product.name}
            sizes="(max-width: 680px) 50vw, 25vw"
          />
          <Photo
            src={product.images[1]}
            alt=""
            className="alternate"
            sizes="(max-width: 680px) 50vw, 25vw"
          />
        </Link>
        <Save product={product} />
        <button
          className="icon quick"
          aria-label={`Quick add ${product.name}`}
          aria-expanded={quick}
          onClick={() => setQuick(!quick)}
        >
          <Plus size={19} />
        </button>
        {quick && (
          <div className="quick-panel">
            <span className="label">Add in {colour}</span>
            <div className="sizes">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    store.add(product, colour, size);
                    setQuick(false);
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="card-title">
        <Link href={`/product/${product.slug}`}>{product.name}</Link>
        <span>{money(product.price)}</span>
      </div>
      <Swatches product={product} selected={colour} onSelect={setColour} />
    </article>
  );
}
export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="product-grid">
      {items.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
export function Shop({ category }: { category?: Category }) {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState("");
  const [colour, setColour] = useState("");
  const [price, setPrice] = useState("");
  const [sort, setSort] = useState("featured");
  const [filters, setFilters] = useState(false);
  const items = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!size || p.sizes.includes(size)) &&
      (!colour || p.variants.includes(colour as Colour)) &&
      (!price ||
        (price === "over" ? p.price > 100 : p.price <= Number(price))) &&
      `${p.name} ${p.description} ${categories[p.category]}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (sort === "low") items.sort((a, b) => a.price - b.price);
  if (sort === "high") items.sort((a, b) => b.price - a.price);
  if (sort === "name") items.sort((a, b) => a.name.localeCompare(b.name));
  return (
    <section className="section shop">
      <nav className="category-nav" aria-label="Product categories">
        <Link href="/shop" aria-current={!category ? "page" : undefined}>
          Shop all
        </Link>
        {Object.entries(categories).map(([id, name]) => (
          <Link
            key={id}
            href={`/shop/${id}`}
            aria-current={category === id ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      <div className="shop-toolbar">
        <label className="search-field">
          <Search size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the collection"
            aria-label="Search the collection"
          />
        </label>
        <button
          className="button outline"
          aria-expanded={filters}
          onClick={() => setFilters(!filters)}
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
        <label className="sort">
          <span className="sr-only">Sort by</span>
          <select
            aria-label="Sort by"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="low">Price low to high</option>
            <option value="high">Price high to low</option>
            <option value="name">Name A–Z</option>
          </select>
        </label>
      </div>
      {filters && (
        <div className="filters">
          <label>
            Size
            <select
              aria-label="Size"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            >
              <option value="">All sizes</option>
              {["XS", "S", "M", "L", "XL", "XXL", "One size"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Colour
            <select
              aria-label="Colour"
              value={colour}
              onChange={(e) => setColour(e.target.value)}
            >
              <option value="">All colours</option>
              {Object.keys(colours).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Price
            <select
              aria-label="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            >
              <option value="">Any price</option>
              <option value="50">£50 and under</option>
              <option value="100">£100 and under</option>
              <option value="over">Over £100</option>
            </select>
          </label>
          <button
            className="text-link"
            onClick={() => {
              setSize("");
              setColour("");
              setPrice("");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <p className="label result-count" aria-live="polite">
        {items.length} {items.length === 1 ? "piece" : "pieces"}
      </p>
      {items.length ? (
        <ProductGrid items={items} />
      ) : (
        <p className="empty">No pieces match these filters.</p>
      )}
    </section>
  );
}
