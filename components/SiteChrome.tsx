"use client";

import { usePathname } from "next/navigation";
import { Analytics } from "./Analytics";
import { Footer } from "./Footer";
import { Header } from "./Header";

const HEADERLESS_ROUTES = new Set(["/offre-lancement"]);
const FOOTERLESS_ROUTES = new Set(["/offre-lancement", "/diagnostic-acquisition-locale"]);

export function SiteChrome({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const isHeaderless = HEADERLESS_ROUTES.has(pathname);
  const isFooterless = FOOTERLESS_ROUTES.has(pathname);

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      {!isHeaderless ? <Header /> : null}
      {children}
      {!isFooterless ? <Footer /> : null}
      <Analytics />
    </>
  );
}
