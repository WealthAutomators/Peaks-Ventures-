import type { Metadata } from "next";
import { Archivo, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/navbar/site-header";
import { Footer } from "@/components/footer/footer";
import { Providers } from "@/components/providers/Providers";
import { company } from "@/data/company";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteTitle = `${company.name} — ${company.tagline}`;

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  applicationName: company.name,
  authors: [{ name: company.name }],
  keywords: [
    "Peaks Ventures",
    "outdoor lifestyle",
    "desert gear",
    "travel bags",
    "camp living",
    "Arizona",
    "Vail AZ",
  ],
  openGraph: {
    title: siteTitle,
    description: company.description,
    siteName: company.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/hero/hero-1.jpg",
        width: 1200,
        height: 630,
        alt: "Peaks Ventures — outdoor lifestyle gear",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: company.description,
    images: ["/hero/hero-1.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: company.name,
      email: company.email,
      description: company.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: company.address.street,
        addressLocality: company.address.city,
        addressRegion: company.address.state,
        postalCode: company.address.zip,
        addressCountry: "US",
      },
    },
    {
      "@type": "WebSite",
      name: company.name,
      description: company.description,
      publisher: { "@type": "Organization", name: company.name },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${sourceSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
