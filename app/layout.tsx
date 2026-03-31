import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://web3-expose-rickroll.vercel.app"),
  title: "Web3 Coordination Expose | Full Evidence",
  description:
    "We have stayed silent for too long. The full story, names, and on-chain receipts are now public.",
  openGraph: {
    title: "Web3 Coordination Expose | Full Evidence",
    description:
      "Big names, major funds, and the complete timeline. We are publishing everything.",
    images: ["/opengraph-image"],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web3 Coordination Expose | Full Evidence",
    description:
      "Major Web3 companies and funds are named in this report. Full details inside.",
    images: ["/twitter-image"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
