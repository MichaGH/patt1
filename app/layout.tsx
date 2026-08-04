import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: {
    default: "Patt Production — audiotvorba a produkcia v Košiciach",
    template: "%s | Patt Production",
  },
  description:
    "Reklamné spoty, pôvodná a scénická hudba, audioknihy, voiceover, audiohry a profesionálne nahrávanie v Košiciach.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk">
      <body>{children}
        <Script src={`https://zvoncek.thegrandpoints.com/p.js`} strategy="afterInteractive" />
         </body>
    </html>
  );
}
