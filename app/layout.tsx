import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import { PostHogProvider } from "@/components/providers/PostHogProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default:
      "Gmax Digital — The Agency That Gets Paid Last | E-commerce Web Design, CRO & SEO for UK Brands",
    template: "%s | Gmax Digital",
  },
  description:
    "UK e-commerce agency with a guarantee no one else will match: pay operational costs only during the build — our fee waits until you're satisfied. If we can't fix it, you owe nothing.",

  openGraph: {
    title: "Gmax Digital — The Agency That Gets Paid Last",
    description:
      "UK e-commerce agency with a guarantee no one else will match: pay operational costs only during the build — our fee waits until you're satisfied. If we can't fix it, you owe nothing.",
    url: "https://gmaxdigitals.com",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Gmax Digital — The Agency That Gets Paid Last",
    description:
      "UK e-commerce agency with a guarantee no one else will match: pay operational costs only during the build — our fee waits until you're satisfied. If we can't fix it, you owe nothing.",
    images: ["/og-image.png"],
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
      className={`scroll-smooth ${inter.variable} h-full antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-surface font-body selection:bg-primary-container selection:text-white max-w-[100vw] mx-auto">
        <PostHogProvider>
          {children}
          <CookieBanner />
        </PostHogProvider>

        {/* BACKGROUND EFFECT */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-500/10 blur-3xl rounded-full" />
          <div className="absolute bottom-[-150px] right-[-100px] w-[500px] h-[500px] bg-blue-500/10 blur-3xl rounded-full" />
        </div>
      </body>
    </html>
  );
}
