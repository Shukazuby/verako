"use client";

import Link from "next/link";
import { useState } from "react";
import { money, products } from "@/lib/catalog";
import { BagLines } from "./chrome";
import { ProductGrid } from "./shop";
import { useStore } from "./store";

export function Wishlist() {
  const store = useStore();
  const items = products.filter((product) =>
    store.saved.includes(product.slug),
  );
  return (
    <section className="section">
      {items.length ? (
        <ProductGrid items={items} />
      ) : (
        <div className="empty">
          <p>Save the pieces you want to come back to.</p>
          <Link className="button primary" href="/shop">
            Explore the shop
          </Link>
        </div>
      )}
    </section>
  );
}
export function Cart() {
  const store = useStore();
  return (
    <section className="section cart-layout">
      <BagLines />
      <aside className="order-summary">
        <h2>Bag summary</h2>
        <p className="subtotal">
          <span>Subtotal</span>
          <strong>{money(store.subtotal)}</strong>
        </p>
        <p>Delivery calculated at checkout.</p>
        <Link
          className="button primary"
          href={store.count ? "/checkout" : "/shop"}
        >
          {store.count ? "Checkout" : "Explore the shop"}
        </Link>
      </aside>
    </section>
  );
}
export function Checkout() {
  const store = useStore();
  const [confirmation, setConfirmation] = useState("");
  const shipping = store.subtotal >= 120 ? 0 : 5;
  if (confirmation)
    return (
      <section className="section empty" aria-live="polite">
        <h2>Demo order complete.</h2>
        <p>Reference {confirmation}. No payment was collected.</p>
        <Link className="button primary" href="/shop">
          Back to the shop
        </Link>
      </section>
    );
  if (!store.count)
    return (
      <section className="section empty">
        <p>Add a piece to your shopping bag to start checkout.</p>
        <Link className="button primary" href="/shop">
          Explore the shop
        </Link>
      </section>
    );
  return (
    <section className="section cart-layout">
      <form
        className="form-stack"
        onSubmit={(e) => {
          e.preventDefault();
          setConfirmation(`VRK-${Date.now().toString(36).toUpperCase()}`);
          store.clear();
        }}
      >
        <h2>Delivery details</h2>
        <p>This is a demo checkout. Use sample details.</p>
        <label>
          Full name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Street address
          <input name="address" autoComplete="street-address" required />
        </label>
        <label>
          City
          <input name="city" autoComplete="address-level2" required />
        </label>
        <label>
          Postcode
          <input name="postcode" autoComplete="postal-code" required />
        </label>
        <label>
          Country
          <select name="country" autoComplete="country-name">
            <option>United Kingdom</option>
          </select>
        </label>
        <button className="button primary">Place demo order</button>
      </form>
      <aside className="order-summary">
        <h2>Order summary</h2>
        {store.lines.map((line) => (
          <p
            key={[line.slug, line.colour, line.size].join("|")}
            className="subtotal"
          >
            <span>
              {line.quantity} × {line.product.name}
            </span>
            <span>{money(line.quantity * line.product.price)}</span>
          </p>
        ))}
        <p className="subtotal">
          <span>Delivery</span>
          <span>{shipping ? money(shipping) : "Free"}</span>
        </p>
        <p className="subtotal">
          <strong>Total</strong>
          <strong>{money(store.subtotal + shipping)}</strong>
        </p>
      </aside>
    </section>
  );
}
export function ContactForm() {
  const [done, setDone] = useState(false);
  return (
    <form
      className="form-stack"
      onSubmit={(event) => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(event.currentTarget));
        const drafts = JSON.parse(
          localStorage.getItem("verako-contact-drafts") ?? "[]",
        );
        localStorage.setItem(
          "verako-contact-drafts",
          JSON.stringify([...drafts, data]),
        );
        setDone(true);
      }}
    >
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Topic
        <select name="topic">
          <option>Product enquiry</option>
          <option>Delivery & returns</option>
          <option>Press & creative projects</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button className="button primary">Save demo message</button>
      {done && <p role="status">Your message was saved on this device.</p>}
    </form>
  );
}
