import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans, Jost } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fyodor = localFont({
  src: "../fonts/Fyodor-Bold.ttf",
  variable: "--font-fyodor",
  weight: "700",
});

const imuch = localFont({
  src: [
    { path: "../fonts/iMuch Regular.otf", weight: "400" },
    { path: "../fonts/iMuch Bold.otf", weight: "700" },
  ],
  variable: "--font-imuch",
});

export const metadata: Metadata = {
  title: "Execute",
  description:
    "Proprietary infrastructure. Fastest data. Precision execution. The edge you've been missing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${jost.variable} ${fyodor.variable} ${imuch.variable} ${ibmPlexSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
