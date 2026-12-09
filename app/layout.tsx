import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import { type ReactNode, Suspense } from 'react';
import AnalyticsTracker from '../components/AnalyticsTracker';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { BLOG_POSTS } from '../data/house-sitting/house-sitting';
import { ALL_RESOURCES } from '../data/resources/resources';
import { SITE_CONFIG, SITE_COPY } from '../site-config';
import { DEFAULT_OG_IMAGE, PUBLISHER_LOGO_URL } from '../utils/content';
import '../styles.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const dmSans = localFont({
  src: [
    {
      path: './fonts/dm-sans-latin.woff2',
      style: 'normal',
    },
    {
      path: './fonts/dm-sans-latin-italic.woff2',
      style: 'italic',
    },
  ],
  variable: '--f-main',
  display: 'swap',
});

const cormorant = localFont({
  src: [
    {
      path: './fonts/cormorant-garamond-latin.woff2',
      style: 'normal',
    },
    {
      path: './fonts/cormorant-garamond-latin-italic.woff2',
      style: 'italic',
    },
  ],
  variable: '--f-serif',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  variable: '--f-mono',
  display: 'swap',
});

const OG_IMAGE_URL = DEFAULT_OG_IMAGE;

export const metadata: Metadata = {
  metadataBase: new URL('https://sitterjourney.com'),
  title: {
    default: SITE_COPY.siteTitle,
    template: '%s | Sitter Journey',
  },
  description: SITE_COPY.siteDescription,
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/icon.svg?v=2', type: 'image/svg+xml' },
      { url: '/icon-48.png?v=2', sizes: '48x48', type: 'image/png' },
      { url: '/icon.png?v=2', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.ico?v=2', sizes: 'any' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: [{ url: '/apple-icon.png?v=2', sizes: '180x180', type: 'image/png' }],
  },
  keywords: [
    'House Sitting Blog',
    'House Sitting Blogs',
    'House Sitting',
    'House Sitter',
    'Pet Sitting Blog',
    'House Sitting Tips',
    'TrustedHousesitters',
    'TrustedHousesitters Review',
    'Solo Female Travel',
    'Slow Travel',
    'Pet Sitting',
    'Free Travel Accommodation',
    'Sitter Journey',
    'Full Time Travel',
  ],
  authors: [{ name: 'Yulia', url: 'https://sitterjourney.com/about' }],
  creator: 'Yulia',
  publisher: 'Sitter Journey',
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
  openGraph: {
    title: SITE_COPY.siteTitle,
    description: SITE_COPY.siteDescription,
    url: 'https://sitterjourney.com',
    siteName: 'Sitter Journey',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 840,
        alt: 'Sitter Journey - Full-Time Travel & House Sitting',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_COPY.siteTitle,
    description: SITE_COPY.siteDescription,
    images: [OG_IMAGE_URL],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://sitterjourney.com/#website',
        url: 'https://sitterjourney.com',
        name: 'Sitter Journey',
        description:
          'A house sitting blog featuring pet care guides, budget math, and full-time slow travel stories by Yulia.',
        publisher: {
          '@id': 'https://sitterjourney.com/#author',
        },
      },
      {
        '@type': 'Blog',
        '@id': 'https://sitterjourney.com/blog#blog',
        url: 'https://sitterjourney.com/blog',
        name: SITE_COPY.blog.schemaName,
        description: SITE_COPY.blog.description,
        inLanguage: 'en-US',
        isPartOf: {
          '@id': 'https://sitterjourney.com/#website',
        },
        author: {
          '@id': 'https://sitterjourney.com/#author',
        },
        publisher: {
          '@id': 'https://sitterjourney.com/#organization',
        },
      },
      {
        '@type': 'Person',
        '@id': 'https://sitterjourney.com/#author',
        name: 'Yulia',
        url: 'https://sitterjourney.com/about',
        jobTitle: 'House Sitter & Travel Writer',
        description:
          'Solo traveler and house sitter sharing personal insights, real budget math, and lessons from my stays.',
        sameAs: [
          SITE_CONFIG.socials.instagram,
          SITE_CONFIG.socials.facebook,
          SITE_CONFIG.socials.tiktok,
          SITE_CONFIG.socials.pinterest,
        ],
      },
      {
        '@type': 'Organization',
        '@id': 'https://sitterjourney.com/#organization',
        name: 'Sitter Journey',
        url: 'https://sitterjourney.com',
        logo: PUBLISHER_LOGO_URL,
        founder: {
          '@id': 'https://sitterjourney.com/#author',
        },
        sameAs: [
          SITE_CONFIG.socials.instagram,
          SITE_CONFIG.socials.facebook,
          SITE_CONFIG.socials.tiktok,
          SITE_CONFIG.socials.pinterest,
        ],
      },
    ],
  };

  const isProduction = process.env.NODE_ENV === 'production';
  const gaId = isProduction ? SITE_CONFIG.googleAnalyticsId : '';
  const blogPaths = BLOG_POSTS.map((post) => `/${post.slug}`);
  const resourcePaths = ALL_RESOURCES.map((item) => `/${item.slug}`);

  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${cormorant.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                var isProdHost = window.location.hostname === 'sitterjourney.com' || window.location.hostname === 'www.sitterjourney.com';
                if (!isProdHost) {
                  window['ga-disable-${gaId}'] = true;
                } else {
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  window.gtag = gtag;
                  gtag('js', new Date());
                  gtag('config', '${gaId}', {
                    send_page_view: false,
                    page_path: window.location.pathname,
                  });
                }
              `}
            </Script>
          </>
        )}

        <div className="app-root">
          <Suspense fallback={null}>
            <AnalyticsTracker />
          </Suspense>
          <div className="studio-depth" />
          <Navigation blogPaths={blogPaths} resourcePaths={resourcePaths} />
          <main className="main-viewport">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
