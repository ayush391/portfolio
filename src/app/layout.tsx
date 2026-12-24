import { profile, SITE_URL } from "@/content/profile";
import { Metadata } from "next";
import { Nunito, Rammetto_One } from "next/font/google";
import ViewTransition from "./components/view-transition";
import "./globals.css";

const body = Nunito({ subsets: ["latin"], variable: "--font-body" });
const display = Rammetto_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const name = `${profile.firstName} ${profile.lastName}`;
const title = `${name}, ${profile.headline.toLowerCase()}`;
const description =
  "Frontend developer working with React, Next.js and TypeScript on loyalty platforms, healthcare tools and SaaS products.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s by ${name}` },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: name,
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="bg-white font-sans text-neutral-900">
        <ViewTransition>{children}</ViewTransition>
      </body>
    </html>
  );
}
