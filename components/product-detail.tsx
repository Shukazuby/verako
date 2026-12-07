"use client";

import { useState } from "react";
import Link from "next/link";
import { categories, colours, money, type Product } from "@/lib/catalog";
import { Photo } from "./photo";
import { Save, Swatches } from "./shop";
import { useStore } from "./store";

const views = ["Front", "Back", "Fabric detail"];
export function ProductDetail({ product }: { product: Product }) {
  const [view, setView] = useState(0);
  const [colour, setColour] = useState(product.variants[0]);
  const [size, setSize] = useState(
    product.sizes.length === 1 ? product.sizes[0] : "",
  );
  const store = useStore();
  return (
    <section className="section detail">
      <div className="detail-gallery">
        <div className="detail-photo">
          <Photo
            src={product.images[view]}
            alt={`${product.name}, ${views[view]}`}
            priority={view === 0}
          />
        </div>
        <div className="thumbs">
          {product.images.map((src, index) => (
            <button
              key={src}
              onClick={() => setView(index)}
              aria-label={views[index]}
              aria-pressed={index === view}
            >
              <Photo src={src} alt="" sizes="100px" />
            </button>
          ))}
        </div>
      </div>
      <div className="detail-info">
        <Link className="label text-link" href={`/shop/${product.category}`}>
          {categories[product.category]}
        </Link>
        <h1>{product.name}</h1>
        <p className="detail-price">{money(product.price)}</p>
        <p>{product.description}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (size) store.add(product, colour, size);
          }}
        >
          <p className="label">
            <span
              className="variant-dot"
              style={{ background: colours[colour] }}
            />{" "}
            Colour · {colour}
          </p>
          <Swatches product={product} selected={colour} onSelect={setColour} />
          <label className="size-label" htmlFor="product-size">
            Size
          </label>
          <select
            id="product-size"
            className="size-select"
            required
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            <option value="" disabled>
              Choose size
            </option>
            {product.sizes.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <div className="detail-actions">
            <button className="button primary" type="submit">
              Add to bag
            </button>
            <Save product={product} />
          </div>
        </form>
        <details>
          <summary>Size guide</summary>
          {product.category === "accessories" ? (
            <p>
              One size. Headwear fits a 54–61 cm head circumference. Bags use an
              adjustable strap.
            </p>
          ) : (
            <>
              <p>Unisex fit. Measurements in centimetres refer to the body.</p>
              <table>
                <thead>
                  <tr>
                    <th>Size</th>
                    {product.sizes.map((s) => (
                      <th key={s}>{s}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>Chest</th>
                    {[84, 90, 96, 102, 108, 114].map((n) => (
                      <td key={n}>{n}</td>
                    ))}
                  </tr>
                  <tr>
                    <th>Waist</th>
                    {[68, 74, 80, 86, 92, 98].map((n) => (
                      <td key={n}>{n}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </>
          )}
        </details>
        <details>
          <summary>Fabric & care</summary>
          <p>
            {product.material}. {product.care}
          </p>
        </details>
        <details>
          <summary>Delivery & returns</summary>
          <p>
            UK standard delivery £5. Free on orders over £120. Returns within 28
            days.
          </p>
          <Link className="text-link" href="/shipping-returns">
            Read the policy
          </Link>
        </details>
      </div>
    </section>
  );
}
