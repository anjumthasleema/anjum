import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anjumthasleema.com"),
  title: {
    default: "Attar Anjum Thasleema | SAP OTC Functional Consultant",
    template: "%s | Anjum Thasleema",
  },
  description:
    "SAP Order-to-Cash (OTC) Functional Consultant with 1+ year of hands-on experience in SAP S/4HANA SD and SAP C4C. Supporting global operations across Europe, New Zealand, and Australia. SAP SD Certified.",
  keywords: [
    "SAP OTC Consultant",
    "SAP S/4HANA SD",
    "SAP C4C",
    "Order to Cash",
    "SAP Functional Consultant",
    "SAP SD",
    "SAP C4C Sales and Service",
    "Pitney Bowes",
    "SAP S/4HANA",
    "Anjum Thasleema",
    "Attar Anjum Thasleema",
    "SAP Certified",
    "Pune India",
    "SAP Portfolio",
  ],
  authors: [{ name: "Attar Anjum Thasleema", url: "https://anjumthasleema.com" }],
  creator: "Attar Anjum Thasleema",
  publisher: "Attar Anjum Thasleema",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://anjumthasleema.com",
    title: "Attar Anjum Thasleema | SAP OTC Functional Consultant",
    description:
      "SAP Order-to-Cash Functional Consultant. SAP S/4HANA SD & SAP C4C expert with global enterprise experience at Pitney Bowes.",
    siteName: "Anjum Thasleema Portfolio",
    images: [
      {
        url: "/anjum3.png",
        width: 1200,
        height: 630,
        alt: "Attar Anjum Thasleema — SAP OTC Functional Consultant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Attar Anjum Thasleema | SAP OTC Functional Consultant",
    description:
      "SAP OTC Functional Consultant specializing in SAP S/4HANA SD and SAP C4C with global enterprise experience.",
    images: ["/anjum3.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: "https://anjumthasleema.com",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0e1a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Attar Anjum Thasleema",
              jobTitle: "SAP OTC Functional Consultant",
              description:
                "SAP Order-to-Cash Functional Consultant specializing in SAP S/4HANA SD and SAP C4C.",
              url: "https://anjumthasleema.com",
              email: "anjumthasleema88@gmail.com",
              telephone: "+91 8125697698",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Pune",
                addressCountry: "India",
              },
              worksFor: {
                "@type": "Organization",
                name: "Pitney Bowes India Pvt. Ltd.",
              },
              alumniOf: {
                "@type": "EducationalOrganization",
                name: "Tadipatri Engineering College",
              },
              knowsAbout: [
                "SAP S/4HANA SD",
                "SAP C4C",
                "Order-to-Cash",
                "SAP OTC",
                "Functional Testing",
                "Business Process Analysis",
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
