import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/components/providers/auth-provider";
import { AgencyProvider } from "@/components/providers/agency-provider"
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";

// Supabase is used by the client-side auth provider. Keep the application
// request-driven so Next.js does not execute that client provider while
// statically prerendering pages during a Vercel build.
export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hembox.tech"),
  title: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
  description: "HEMBOX Tech designs brands, builds business websites and develops digital products for companies in Zambia. Explore our services and start a project.",
  openGraph: {
    title: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
    description: "Brand identity, business websites and digital products from HEMBOX Tech, a technology company serving businesses in Zambia.",
    siteName: BRAND_NAME,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
    description: "Explore branding, website design and digital product services from HEMBOX Tech. Practical technology built around the needs of your business.",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="selection:bg-coral/20 selection:text-navy">
        <AuthProvider>
          <AgencyProvider>
            {children}
            <Toaster />
          </AgencyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
