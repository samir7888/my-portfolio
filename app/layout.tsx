import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sameer Basnet - Full Stack Developer",
    template: "%s | Sameer Basnet",
  },
  description:
    "Full Stack Developer building end-to-end web applications with Next.js, React, Node.js, PostgreSQL and Redis. Creating fast, secure and user-friendly applications with clean code.",
  keywords: [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Web Developer",
    "Portfolio",
    "Sameer Basnet",
    "Responsive Design",
    "Modern Web Development",
  ],
  authors: [{ name: "Sameer Basnet" }],
  creator: "Sameer Basnet",
  publisher: "Sameer Basnet",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://basnetsameer.com.np/"), // Replace with your actual domain
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://basnetsameer.com.np/", // Replace with your actual domain
    title: "Sameer Basnet - Full Stack Developer",
    description:
      "Full Stack Developer building end-to-end web applications with Next.js, React, Node.js, PostgreSQL and Redis. Creating fast, secure and user-friendly applications with clean code.",
    siteName: "Sameer Basnet Portfolio",
    images: [
      {
        url: "/og-image.png", // Add your Open Graph image
        width: 1200,
        height: 630,
        alt: "Sameer Basnet - Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sameer Basnet - Full Stack Developer",
    description:
      "Full Stack Developer building web applications with Next.js, React, Node.js and PostgreSQL.",
    creator: "@sameerbasnet", // Replace with your Twitter handle
    images: ["/og-image.jpg"], // Add your Twitter card image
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
  verification: {
    google: "your-google-verification-code", // Add your Google Search Console verification
    // yandex: "your-yandex-verification-code",
    // yahoo: "your-yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased max-w-3xl dark:bg-black mx-auto`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
