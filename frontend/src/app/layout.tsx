import localFont from 'next/font/local';
import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

import ClickSpark from '@/components/ui/ClickSpark';
import SmoothScroll from '@/components/ui/SmoothScroll';
import { Dock } from '@/components/ui/Dock';

import { BIO, jsonLd, pageMetadata, PERSON_NAME, person, SITE_URL } from "@/lib/site";

const outfit = localFont({ src: './fonts/outfit-latin.woff2', weight: '100 900', display: 'swap' });

export const metadata: Metadata = {
  ...pageMetadata("/", "Hardik Yadav | Full-Stack Web Developer in India", BIO),
  title: {
    default: "Hardik Yadav | Full-Stack Web Developer in India",
    template: "%s | Hardik Yadav",
  },
  metadataBase: new URL(SITE_URL),
  verification: { google: "G-MCfspvx9O7zZA50yCn9vyam-q_GCguhEWLJwNp9vw" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: PERSON_NAME,
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": person["@id"] },
  };

  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#000000" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(website) }} />
      </head>
      <body className={`${outfit.className} overflow-x-clip bg-black text-white antialiased`}>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FJLWTZ7RH9"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FJLWTZ7RH9');
          `}
        </Script>



        <SmoothScroll>
          <ClickSpark
            sparkColor='#fff'
            sparkSize={10}
            sparkRadius={15}
            sparkCount={8}
            duration={400}
          >
            {children}
          </ClickSpark>
        </SmoothScroll>
        <Dock />
      </body>
    </html>
  );
}
