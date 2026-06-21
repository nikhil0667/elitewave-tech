import type { Metadata } from "next";
import { SEO_DATA } from "../data/seo";
import "./globals.css";

export const metadata: Metadata = {
  title: SEO_DATA.title,
  description: SEO_DATA.description,
  keywords: SEO_DATA.keywords,
  authors: [{ name: SEO_DATA.author }],
  metadataBase: new URL(SEO_DATA.siteUrl),
  verification: {
    google: SEO_DATA.googleSiteVerification,
  },
  robots: {
    index: SEO_DATA.robots.index,
    follow: SEO_DATA.robots.follow,
  },
  openGraph: {
    title: SEO_DATA.openGraph.title,
    description: SEO_DATA.openGraph.description,
    url: SEO_DATA.openGraph.url,
    siteName: SEO_DATA.openGraph.siteName,
    images: SEO_DATA.openGraph.images,
    locale: SEO_DATA.openGraph.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: SEO_DATA.twitter.site,
    creator: SEO_DATA.twitter.creator,
    title: SEO_DATA.twitter.title,
    description: SEO_DATA.twitter.description,
    images: [SEO_DATA.twitter.image],
  },
};

const themeScript = `
  (function() {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SEO_DATA.schema) }}
        />
      </head>
      <body className="antialiased min-h-screen bg-white dark:bg-[#030712] text-gray-800 dark:text-gray-100 font-sans selection:bg-indigo-100 dark:selection:bg-indigo-950/50 dark:selection:text-indigo-200 transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
