import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chuckles CFD — Creative Developer & Website Designer",
  description: "I turn ambitious ideas into thoughtful digital experiences. Creative development, website design and vibe coding.",
  metadataBase: new URL("https://chucklescfd.primecfd.org"),
  openGraph: {
    title: "Chuckles CFD — Creative Developer & Website Designer",
    description: "Thoughtful websites. Useful digital experiences. Built with intention.",
    url: "https://chucklescfd.primecfd.org",
    siteName: "Chuckles CFD",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
