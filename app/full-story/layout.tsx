import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web3 Coordination Expose | Evidence Archive",
  description:
    "Decrypting supporting material, timeline data, and corroborating files for the full report.",
  openGraph: {
    title: "Web3 Coordination Expose | Evidence Archive",
    description:
      "Supporting material and timeline data are being decrypted. Full report access in progress.",
    images: ["/opengraph-image"],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web3 Coordination Expose | Evidence Archive",
    description:
      "Supporting material and timeline data are being decrypted for the full report.",
    images: ["/twitter-image"],
  },
};

export default function FullStoryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
