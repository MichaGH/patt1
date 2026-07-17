import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Patt Production — nahrávacie a produkčné štúdio Košice",
    template: "%s | Patt Production",
  },
  description:
    "Profesionálne nahrávanie, hudobná produkcia a zvuková postprodukcia v Košiciach.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk">
      <body>{children}</body>
    </html>
  );
}
