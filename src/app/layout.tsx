import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Instagram, Facebook } from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

// Social links for structured data
const socialLinks = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/techartistrydesigns?igsh=NG5pcXFldmpoNWox&utm_source=qr",
    label: "Instagram",
    color: "hover:text-blue-400",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/share/176zHaXXTx/?mibextid=wwXIfr",
    label: "Facebook",
    color: "hover:text-cyan-400",
  },
];

export const metadata: Metadata = {
  title: "TechArtistry Designs | Web & App Developers in Johannesburg, South Africa",
  description:
    "Custom websites, mobile apps, and UI/UX solutions by TechArtistry Designs in Johannesburg. We specialize in powerful, scalable digital products for South African and global businesses.",
  keywords: [
    "Web Development Johannesburg",
    "App Development South Africa",
    "UI/UX Design Gauteng",
    "E-commerce websites",
    "TechArtistry Designs",
    "Website design Oakdene",
    "South African developers",
    "Next.js developers Johannesburg",
  ],
  authors: [{ name: "TechArtistry Designs", url: "https://www.techartistrydesigns.com" }],
  metadataBase: new URL("https://www.techartistrydesigns.com"),
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "TechArtistry Designs | Web & App Development in South Africa",
    description:
      "Professional digital services including website development, app design, UI/UX, and e-commerce — built in Johannesburg, delivered worldwide.",
    url: "https://www.techartistrydesigns.com",
    siteName: "TechArtistry Designs",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TechArtistry Designs Portfolio",
      },
    ],
    locale: "en_ZA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TechArtistry Designs | Websites & Apps in Johannesburg",
    description:
      "Elegant websites and mobile apps made by South African developers. Get a modern digital solution tailored for your business.",
    images: ["/og-image.png"],
    site: "@TechArtistry",
    creator: "@TechArtistry",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Structured Data for Local SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "TechArtistry Designs",
              url: "https://www.techartistrydesigns.com",
              logo: "https://www.techartistrydesigns.com/logo.png",
              sameAs: socialLinks.map((link) => link.href),
              address: {
                "@type": "PostalAddress",
                streetAddress: "Oakdene Parks, Oakdene",
                addressLocality: "Johannesburg South",
                addressRegion: "Gauteng",
                postalCode: "2190",
                addressCountry: "ZA",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+27-87-265-9485",
                contactType: "Customer Service",
              },
            }),
          }}
        />
      </head>
      <body className={`font-sans ${inter.variable} ${poppins.variable}`}>
        {children}
      </body>
    </html>
  );
}
