import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://invitrolifesciences.com"),
  title: "INVITRO | Plant Science, Mycology & Natural Compounds",
  description:
    "INVITRO cultivates plant tissue, mushrooms, botanical oils, and nano-gel extracts as high-value biological materials under controlled laboratory conditions.",
  openGraph: {
    title: "INVITRO | Plant Science, Mycology & Natural Compounds",
    description:
      "Plant science, mycology, controlled cultivation, and extraction technology for high-value biological materials.",
    type: "website",
    locale: "en_US",
    siteName: "INVITRO",
  },
  twitter: {
    card: "summary_large_image",
    title: "INVITRO | Plant Science, Mycology & Natural Compounds",
    description:
      "Cultivating the future of natural science through tissue culture, mycology, and botanical extraction.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f1e8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
