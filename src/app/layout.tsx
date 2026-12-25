import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Devanagari, Space_Grotesk } from "next/font/google";
import { SITE_URL, SITE_CONFIG, ACADEMIC_INFO } from "@/lib/config";
import { SoundProvider } from "@/components/SoundSystem";
import { ExperienceProvider } from "@/components/ExperienceContext";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["500", "600"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Amritesh Mishra | Software & Systems Engineer",
    template: "%s | Amritesh Mishra",
  },
  description:
    "Official portfolio of Amritesh Mishra — Computer Science Engineering undergraduate (8.88 CGPA, Anna University) from Nepal building scalable Next.js/Spring Boot backends, AI release systems, and Linux security tools.",
  keywords: [
    "Amritesh Mishra",
    "Amritesh Mishra Nepal",
    "Amritesh Mishra Software Engineer",
    "Amritesh Mishra Anna University",
    "Code by Amrit",
    "amrit-verse",
    "Software Engineer Nepal India",
    "Backend Developer",
    "Linux Systems Engineer",
    "ReleaseTrace",
    "ThreatDesk",
    "TeLSA",
    "Entertain Lawyers",
    "Next.js",
    "Spring Boot",
    "PostgreSQL",
    "Cybersecurity",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_URL }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "profile",
    firstName: "Amritesh",
    lastName: "Mishra",
    username: "amrit-verse",
    locale: "en_US",
    url: SITE_URL,
    title: "Amritesh Mishra | Software & Systems Engineer",
    description:
      "Understanding systems. Building what lasts. Backend platforms, ReleaseTrace AI, ThreatDesk security rules, and Linux virtualization by Amritesh Mishra.",
    siteName: "Amritesh Mishra",
    images: [
      {
        url: `${SITE_URL}/hero-himalaya.jpg`,
        width: 2400,
        height: 1800,
        alt: "Amritesh Mishra — Software & Systems Engineer from Nepal in the Himalayas",
      },
      {
        url: `${SITE_URL}/hero-ooty.jpg`,
        alt: "Amritesh Mishra — Software & Systems Engineer outdoors by the lake in Ooty",
      },
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Amritesh Mishra — Software & Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amritesh Mishra | Software & Systems Engineer",
    description:
      "Engineering portfolio of Amritesh Mishra — Backend architectures, ReleaseTrace, ThreatDesk, and Linux systems.",
    images: [`${SITE_URL}/hero-himalaya.jpg`, `${SITE_URL}/og-image.png`],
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

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060607",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE_CONFIG.name,
  alternateName: ["Amrit", "Code by Amrit", "amrit-verse", "Amritesh"],
  url: SITE_URL,
  image: [`${SITE_URL}/hero-himalaya.jpg`, `${SITE_URL}/hero-ooty.jpg`],
  email: SITE_CONFIG.email,
  jobTitle: "Software & Systems Engineer",
  description:
    `Computer Science Engineering student (${ACADEMIC_INFO.cgpa} CGPA, Anna University) from Nepal building full-stack platforms, release intelligence engines, and Linux security tooling.`,
  nationality: {
    "@type": "Country",
    name: "Nepal",
  },
  homeLocation: {
    "@type": "Place",
    name: "Kathmandu & Rautahat, Nepal",
  },
  workLocation: {
    "@type": "Place",
    name: "Chennai, Tamil Nadu, India",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Excel Engineering College (Anna University)",
    },
    {
      "@type": "EducationalOrganization",
      name: "Xavier International Secondary School, Kathmandu",
    },
  ],
  sameAs: [
    SITE_CONFIG.links.github,
    SITE_CONFIG.links.linkedin,
    SITE_CONFIG.links.tryhackme,
    SITE_CONFIG.links.hackerrank,
  ],
  knowsAbout: [
    "Software Engineering",
    "Backend Systems Architecture",
    "Linux Internals",
    "Cybersecurity & Digital Risk Protection",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Spring Boot",
    "Java",
    "Python",
    "PostgreSQL",
    "Prisma",
    "QEMU / KVM Virtualization",
  ],
};

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateModified: "2026-12-25",
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${SITE_URL}/hero-himalaya.jpg`,
  },
  mainEntity: {
    "@id": `${SITE_URL}/#person`,
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Amritesh Mishra",
  alternateName: ["Code by Amrit", "amritesh.com.np"],
  url: SITE_URL,
  description: "Understanding systems. Building what lasts.",
  author: {
    "@id": `${SITE_URL}/#person`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${notoSansDevanagari.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://api.github.com" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('signal_theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);if(t==='light'){document.documentElement.classList.add('light');}else{document.documentElement.classList.remove('light');}var m=localStorage.getItem('signal_render_mode');if(m){document.documentElement.setAttribute('data-render-mode',m);}var s=sessionStorage.getItem('amrit_preloader_seen');var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!s&&!r){document.documentElement.setAttribute('data-preloader','on');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bg-primary text-text-primary font-sans antialiased selection:bg-white/25 transition-colors duration-300">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ExperienceProvider>
          <SoundProvider>{children}</SoundProvider>
        </ExperienceProvider>
      </body>
    </html>
  );
}
