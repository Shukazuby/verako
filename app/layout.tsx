import type { Metadata } from "next";
import { Header, Footer } from "@/components/chrome";
import { StoreProvider } from "@/components/store";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "VÉRAKO | Built for the Streets", template: "%s | VÉRAKO" },
  description:
    "London-based, Nigerian-rooted streetwear. Discover heavyweight silhouettes, technical layers and Concrete Culture.",
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  icons: { icon: "/verako-mark.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>
        <noscript>
          <style>{".title-mask > span { transform: none !important; }"}</style>
        </noscript>
        <StoreProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
