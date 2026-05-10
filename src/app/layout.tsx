import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZEN ACADÉMIE - L'Excellence dès le plus jeune âge",
  description: "Rejoignez la Zen Académie à Marcory Zone 4. Formation de football pour jeunes de 2 à 17 ans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
