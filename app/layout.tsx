import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Shiva Mottu — Senior Software Engineer",
  description:
    "Senior Software Engineer with 8+ years building scalable web applications, microservices, and modern user experiences. Expert in React, Node.js, TypeScript, and cloud architectures.",
  keywords: [
    "Shiva Mottu",
    "Senior Software Engineer",
    "Full Stack Developer",
    "React Developer",
    "Node.js",
    "TypeScript",
    "Microservices",
    "D3.js",
    "Data Visualization",
    "Hyderabad",
    "India",
  ],
  authors: [{ name: "Shiva Mottu", url: site.linkedin }],
  creator: "Shiva Mottu",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    title: "Shiva Mottu — Senior Software Engineer",
    description:
      "Building scalable web applications, microservices, and modern user experiences for over 8 years.",
    siteName: "Shiva Mottu Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shiva Mottu — Senior Software Engineer",
    description:
      "Building scalable web applications, microservices, and modern user experiences for over 8 years.",
  },
  alternates: { canonical: "/" },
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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressRegion: "Telangana", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: site.currentCompany },
  sameAs: [site.linkedin, site.github],
  knowsAbout: ["React", "TypeScript", "Node.js", "D3.js", "Microservices", "Data Visualization"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
