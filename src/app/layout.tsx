import { getProfile } from "@/sanity/lib/queries";
import type { Metadata, Viewport } from "next";
import { Nunito, Rammetto_One } from "next/font/google";
import Navigation from "./components/navigation";
import "./globals.css";
import { MODE_SCRIPT } from "./mode";
import { SITE_URL } from "./site";

const body = Nunito({ subsets: ["latin"], variable: "--font-body" });
const display = Rammetto_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const description =
  "Frontend developer working with React, Next.js and TypeScript on loyalty platforms, healthcare tools and SaaS products.";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const name = `${profile.firstName} ${profile.lastName}`;
  const title = `${name}, ${profile.headline.toLowerCase()}`;
  return {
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
}

export const viewport: Viewport = { colorScheme: "light dark" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable}`}
      // The script below adds the mode to it.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
      </head>
      <body className="bg-page font-sans text-fg">
        {children}
        <Navigation />
      </body>
    </html>
  );
}
