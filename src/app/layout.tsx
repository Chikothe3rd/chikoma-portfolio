import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import Nav from "@/components/Nav";
import { ME } from "@/data/site";

const description = "Software engineer, IT support, AI enthusiast and digital specialist in Lusaka, Zambia. See my projects, experience and CV.";

export const metadata: Metadata = {
  title: { default: "Chikoma Sakala, software engineer in Lusaka", template: "%s | Chikoma Sakala" },
  description,
  metadataBase: new URL(ME.url),
  openGraph: { siteName: ME.name, type: "website", locale: "en_GB", description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#fafafa" }, { media: "(prefers-color-scheme: dark)", color: "#09090b" }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        {children}
      </body>
    </html>
  );
}
