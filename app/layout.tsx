import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";

const manropeDisplay = Manrope({
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const dmSansBody = DM_Sans({
  variable: "--font-body",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HandyCraftsman | GTA Handyman Worth Keeping",
  description:
    "GTA handyman known for quality and trustworthiness. After years of bad contractor experiences, clients say HandyCraftsman is the only handyman they'll ever hire. Call 647-803-2825.",
  openGraph: {
    title: "HandyCraftsman | GTA Handyman Worth Keeping",
    description:
      "GTA handyman known for quality and trustworthiness. Serving GTA and Mississauga.",
    type: "website",
    images: ["/images/photo1.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${manropeDisplay.variable} ${dmSansBody.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
