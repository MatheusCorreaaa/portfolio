import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import AppProvider from "@/components/AppProvider";
import Texture from "@/components/Texture";
import CursorBrackets from "@/components/CursorBrackets";
import Boot from "@/components/Boot";
import Nav from "@/components/Nav";
import MenuOverlay from "@/components/MenuOverlay";
import { ME } from "@/lib/content";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { default: `${ME.name} · ${T.pt.role}`, template: `%s · ${ME.name}` },
  description: T.pt.metaDesc,
  openGraph: {
    title: `${ME.name} · ${T.pt.role}`,
    description: T.pt.metaDesc,
    type: "website",
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title: `${ME.name} · ${T.pt.role}`, description: T.pt.metaDesc },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
  viewportFit: "cover",
};

/**
 * Define data-phase antes da primeira pintura:
 *  - "boot": home na primeira visita da sessão (mostra a tela de idioma)
 *  - "ready": qualquer outro caso
 */
const phaseScript = `(function(){var d=document.documentElement;try{d.dataset.phase=(location.pathname==='/'&&!sessionStorage.getItem('booted'))?'boot':'ready'}catch(e){d.dataset.phase='ready'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning data-phase="ready">
      <head>
        <script dangerouslySetInnerHTML={{ __html: phaseScript }} />
      </head>
      <body>
        <AppProvider>
          <Texture />
          <CursorBrackets />
          <Boot />
          <Nav />
          <MenuOverlay />
          <main id="app" className="page">
            {children}
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
