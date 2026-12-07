"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Heart, Search, ShoppingBag, Menu, X, Minus, Plus } from "lucide-react";
import { money, products } from "@/lib/catalog";
import { lineKey, useDrawer, useStore } from "./store";
import { Photo } from "./photo";

const navigation = [
  ["Shop", "/shop"],
  ["New Drops", "/new-drops"],
  ["Collections", "/collections"],
  ["Lookbook", "/lookbook"],
];

function Modal({
  title,
  close,
  children,
  className = "",
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className={`modal ${className}`}
      aria-label={title}
      onCancel={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="modal-inner">
        <header>
          <h2>{title}</h2>
          <button
            className="icon"
            aria-label={`Close ${title}`}
            onClick={close}
          >
            <X size={23} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
export function Header() {
  const [panel, setPanel] = useState<"menu" | "search" | null>(null);
  const [query, setQuery] = useState("");
  const [drawer, setDrawer] = useDrawer();
  const store = useStore();
  const close = () => setPanel(null);
  const results = query.trim()
    ? products.filter((p) =>
        p.name.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : [];
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className="announcement">
        <span className="signal" /> DROP 001 IS LIVE{" "}
        <Link href="/new-drops">Shop the release</Link>
      </div>
      <header className="site-header">
        <button
          className="icon menu-toggle"
          aria-label="Open menu"
          onClick={() => setPanel("menu")}
        >
          <Menu size={23} />
        </button>
        <Link href="/" className="brand" aria-label="VÉRAKO home">
          VÉRAKO
        </Link>
        <nav aria-label="Main navigation">
          {navigation.map(([label, path]) => (
            <Link key={path} href={path}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon"
            aria-label="Search products"
            onClick={() => {
              setQuery("");
              setPanel("search");
            }}
          >
            <Search size={21} />
          </button>
          <Link
            className="icon header-heart"
            href="/wishlist"
            aria-label="Wishlist"
          >
            <Heart size={20} />
          </Link>
          <button
            className="icon bag-toggle"
            aria-label={`Open shopping bag, ${store.count} items`}
            onClick={() => setDrawer(true)}
          >
            <ShoppingBag size={21} />
            <span>{store.count}</span>
          </button>
        </div>
      </header>
      {panel === "menu" && (
        <Modal title="VÉRAKO" close={close} className="menu-modal">
          <nav aria-label="Mobile navigation">
            {[
              ...navigation,
              ["About", "/about"],
              ["Wishlist", "/wishlist"],
              ["Contact", "/contact"],
            ].map(([label, path]) => (
              <Link key={path} href={path} onClick={close}>
                {label}
              </Link>
            ))}
          </nav>
        </Modal>
      )}
      {panel === "search" && (
        <Modal title="Search products" close={close} className="search-modal">
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try hoodie or puffer"
            aria-label="Search products"
          />
          {query.trim() && (
            <ul className="search-results">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link onClick={close} href={`/product/${p.slug}`}>
                    {p.name}
                    <span>{money(p.price)}</span>
                  </Link>
                </li>
              ))}
              {!results.length && <li>No matching pieces.</li>}
            </ul>
          )}
          <Link className="text-link" href="/shop" onClick={close}>
            Browse all pieces
          </Link>
        </Modal>
      )}
      {drawer && (
        <Modal
          title="Your bag"
          close={() => setDrawer(false)}
          className="bag-drawer"
        >
          <BagLines dismiss={() => setDrawer(false)} />
          {store.count > 0 ? (
            <div className="drawer-actions">
              <p className="subtotal">
                <strong>Subtotal</strong>
                <strong>{money(store.subtotal)}</strong>
              </p>
              <Link
                className="button primary"
                href="/checkout"
                onClick={() => setDrawer(false)}
              >
                Checkout
              </Link>
              <Link
                className="button outline"
                href="/cart"
                onClick={() => setDrawer(false)}
              >
                View shopping bag
              </Link>
            </div>
          ) : (
            <Link
              className="button primary"
              href="/shop"
              onClick={() => setDrawer(false)}
            >
              Explore the shop
            </Link>
          )}
        </Modal>
      )}
    </>
  );
}
export function BagLines({ dismiss }: { dismiss?: () => void }) {
  const store = useStore();
  if (!store.lines.length)
    return <p className="empty">Your shopping bag is empty.</p>;
  return (
    <ul className="bag-lines">
      {store.lines.map((line) => (
        <li key={lineKey(line)}>
          <Link
            className="bag-photo"
            href={`/product/${line.slug}`}
            onClick={dismiss}
          >
            <Photo
              src={line.product.images[0]}
              alt={line.product.name}
              sizes="112px"
            />
          </Link>
          <div>
            <Link href={`/product/${line.slug}`} onClick={dismiss}>
              {line.product.name}
            </Link>
            <p className="label">
              {line.colour} / {line.size}
            </p>
            <div className="quantity">
              <button
                aria-label={`Decrease quantity of ${line.product.name}`}
                onClick={() => store.quantity(lineKey(line), -1)}
              >
                <Minus size={15} />
              </button>
              <span>{line.quantity}</span>
              <button
                aria-label={`Increase quantity of ${line.product.name}`}
                onClick={() => store.quantity(lineKey(line), 1)}
              >
                <Plus size={15} />
              </button>
            </div>
          </div>
          <strong>{money(line.product.price * line.quantity)}</strong>
        </li>
      ))}
    </ul>
  );
}
export function Newsletter() {
  const [done, setDone] = useState(false);
  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"))
      .trim()
      .toLowerCase();
    const emails: string[] = JSON.parse(
      localStorage.getItem("verako-drop-list") ?? "[]",
    );
    if (!emails.includes(email))
      localStorage.setItem(
        "verako-drop-list",
        JSON.stringify([...emails, email]),
      );
    setDone(true);
  }
  return (
    <section className="newsletter" id="newsletter">
      <div>
        <p className="label">VÉRAKO drop list</p>
        <h2>
          Don’t miss the
          <br /> next drop.
        </h2>
      </div>
      <div>
        <p>Early access, new releases and dispatches from our world.</p>
        {done ? (
          <p role="status">Saved on this device for the demo.</p>
        ) : (
          <form onSubmit={subscribe}>
            <input
              type="email"
              name="email"
              aria-label="Email address"
              placeholder="Email address"
              required
            />
            <button type="submit">Sign up</button>
          </form>
        )}
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <p className="label">
            Built for the streets.
            <br />
            Defined by culture.
          </p>
          <p>United Kingdom · GBP £</p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/shop">Shop all</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/lookbook">Lookbook</Link>
          <Link href="/about">About</Link>
        </div>
        <div>
          <h2>Customer care</h2>
          <Link href="/contact">Contact</Link>
          <Link href="/shipping-returns">Shipping & returns</Link>
          <Link href="/wishlist">Wishlist</Link>
        </div>
        <div>
          <h2>Follow the drop</h2>
          <Link href="/#newsletter">Drop list</Link>
          <a href="https://www.instagram.com/">Instagram</a>
          <a href="https://www.tiktok.com/">TikTok</a>
        </div>
      </div>
      <div className="footer-logo" aria-hidden="true">
        VÉRAKO
      </div>
      <div className="footer-bottom">
        <span>LONDON BASED. NIGERIAN ROOTED. GLOBALLY WORN.</span>
        <span>© VÉRAKO</span>
      </div>
    </footer>
  );
}
