import "./globals.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css"; // Import FontAwesome styles
config.autoAddCss = false; // Prevent FontAwesome from adding CSS automatically

import Header from "@/components/Header";
import localFont from "next/font/local";

const neueMontreal = localFont({
  src: [
    {
      path: "../../public/fonts/NeueMontreal-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/NeueMontreal-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-neue-montreal",
});

const founders = localFont({
  src: [
    {
      path: "../../public/fonts/FoundersGrotesk-Semibold.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-founders",
});

const nohemi = localFont({
  src: [
    {
      path: "../../public/fonts/Nohemi-Regular.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-nohemi",
});

export const metadata = {
  metadataBase: new URL('https://www.medixa.agency/'),
  title: {
    default: 'Medixa Agency | Digital Marketing Strategies That Drive Growth',
    template: '%s | Medixa Agency'
  },
  description: 'Transform your business with data-driven digital marketing strategies.',
  keywords: ['digital marketing', 'SEO', 'growth strategies', 'lead generation'],
  authors: [{ name: 'Medixa Agency' }],
  creator: 'Medixa Agency',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.medixa.agency/',
    siteName: 'Medixa Agency',
    title: 'Medixa Agency | Digital Marketing Strategies That Drive Growth',
    description: 'Transform your business with data-driven digital marketing strategies.',
    images: ['/logo.png'],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@medixaagency',
    title: 'Medixa Agency | Digital Marketing Strategies That Drive Growth',
    description: 'Transform your business with data-driven digital marketing strategies.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/logo.png" sizes="any" />
        {/* <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" /> */}
      </head>
      <body
        className={`${neueMontreal.variable} ${founders.variable} ${nohemi.variable} antialiased`}
      >
        <Header/>
        <main data-scroll-container className="pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}
