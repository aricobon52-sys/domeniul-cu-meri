import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { BlossomCursor } from "@/components/motion/BlossomCursor";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name} — sală de evenimente în Râmnicu Vâlcea`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#fbf8f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro">
      <body>
        <SmoothScroll />
        <BlossomCursor />
        {children}
      </body>
    </html>
  );
}
