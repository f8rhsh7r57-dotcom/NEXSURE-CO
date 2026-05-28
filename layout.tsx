import type { Metadata, Viewport }  from "next";
import { Plus_Jakarta_Sans }         from "next/font/google";
import { JetBrains_Mono }            from "next/font/google";
import { Toaster }                   from "react-hot-toast";
import { SupabaseProvider }          from "@/context/SupabaseProvider";
import { QueryProvider }             from "@/context/QueryProvider";
import "@/styles/globals.css";

// ── Fonts ─────────────────────────────────────────────────────────────────────
const plusJakarta = Plus_Jakarta_Sans({
  subsets:  ["latin"],
  variable: "--font-plus-jakarta",
  display:  "swap",
  preload:  true,
  weight:   ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets:  ["latin"],
  variable: "--font-jetbrains-mono",
  display:  "swap",
  preload:  false,
  weight:   ["400", "500", "600"],
});

// ── Metadata ──────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://nexsure.vercel.app"
  ),
  title: {
    default:  "Nexsure Co — Next Level Insurance Operations",
    template: "%s | Nexsure Co",
  },
  description:
    "Enterprise insurance operations platform. Manage claims, customers, employees, and analytics in one unified workspace.",
  keywords: [
    "insurance", "claims management", "insurance operations",
    "enterprise SaaS", "Nexsure", "insurance platform",
  ],
  authors:  [{ name: "Nexsure Co", url: "https://nexsure.co" }],
  creator:  "Nexsure Co",
  publisher:"Nexsure Co",

  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         "https://nexsure.vercel.app",
    title:       "Nexsure Co — Next Level Insurance Operations",
    description: "Enterprise insurance operations platform",
    siteName:    "Nexsure Co",
    images: [{
      url:    "/og-image.png",
      width:  1200,
      height: 630,
      alt:    "Nexsure Co Platform",
    }],
  },

  twitter: {
    card:        "summary_large_image",
    title:       "Nexsure Co",
    description: "Next Level Insurance Operations",
    images:      ["/og-image.png"],
  },

  robots: {
    index:  false, // Private platform — don't index
    follow: false,
  },

  icons: {
    icon:    [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple:   "/apple-touch-icon.png",
    other:   [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#1a6cc8" }],
  },

  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width:               "device-width",
  initialScale:        1,
  maximumScale:        1,
  themeColor:          [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)",  color: "#0f1a40" },
  ],
};

// ── Root Layout ───────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased bg-gray-50 text-gray-900 selection:bg-nexsure-100 selection:text-nexsure-900">
        <SupabaseProvider>
          <QueryProvider>
            {children}
            <Toaster
              position="bottom-right"
              gutter={8}
              toastOptions={{
                duration: 3500,
                style: {
                  fontFamily: "var(--font-plus-jakarta)",
                  fontSize:   "13px",
                  fontWeight: "500",
                  borderRadius:"10px",
                  padding:    "12px 16px",
                },
                success: {
                  iconTheme: { primary: "#22c55e", secondary: "#fff" },
                },
                error: {
                  iconTheme: { primary: "#ef4444", secondary: "#fff" },
                },
              }}
            />
          </QueryProvider>
        </SupabaseProvider>
      </body>
    </html>
  );
}
