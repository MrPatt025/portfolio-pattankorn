import type { Metadata } from "next";


import "./globals.css";
// Note: using Google Fonts link because next/font requires SWC and a custom Babel config is present

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"),
  title: "Pattanakorn | World-Class Portfolio",
  description: "The professional portfolio of Pattanakorn, featuring 3D, accessibility, i18n, and world-class web engineering.",
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#ffffff' }, { media: '(prefers-color-scheme: dark)', color: '#0f172a' }],
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
    other: [
      { rel: 'manifest', url: '/manifest.json' }
    ]
  },
  openGraph: {
    title: "Pattanakorn | World-Class Portfolio",
    description: "The professional portfolio of Pattanakorn, featuring 3D, accessibility, i18n, and world-class web engineering.",
    url: "https://yourdomain.com/",
    siteName: "Pattanakorn Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pattanakorn Portfolio Open Graph Image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pattanakorn | World-Class Portfolio",
    description: "The professional portfolio of Pattanakorn, featuring 3D, accessibility, i18n, and world-class web engineering.",
    images: ["/og-image.png"],
    creator: "@yourtwitter",
  },
};







export default function RootLayout({ children }: { children: React.ReactNode }) {

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Preload critical OG image for faster social previews and LCP candidate */}
        <link rel="preload" as="image" href="/og-image.png" />
        {/* Preconnect & load Google Fonts stylesheet. Disable the no-page-custom-font rule because app/router projects with custom Babel cannot use next/font here. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/" />
        {/* PWA / Favicons are provided via Next.js metadata.icons */}
        <link rel="canonical" href="https://yourdomain.com/" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pattanakorn | World-Class Portfolio" />
        <meta name="twitter:description" content="The professional portfolio of Pattanakorn, featuring 3D, accessibility, i18n, and world-class web engineering." />
        <meta name="twitter:image" content="/og-image.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Pattanakorn",
          "url": "https://yourdomain.com/",
          "image": "/og-image.png",

          "sameAs": [
            "https://github.com/MrPatt025",
            "https://linkedin.com/in/yourprofile"
          ],
          "jobTitle": "Full Stack Developer",
          "worksFor": {
            "@type": "Organization",
            "name": "Pattanakorn Portfolio"
          },
          "description": "The professional portfolio of Pattanakorn, featuring 3D, accessibility, i18n, and world-class web engineering."
        }) }} />
      </head>
      <body>
        {/* Skip-to-content: Use a plain anchor; client JS will enhance when client provider mounts */}
        <a href="#main-content" className="skip-to-content sr-only">Skip to main content</a>
        {children}
      </body>

    </html>
  );
}
