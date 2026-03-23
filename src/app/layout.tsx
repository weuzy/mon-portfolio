import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Ousseynou Diop | Développeur Web & Mobile",
  description:
    "Portfolio immersif d'Ousseynou Diop, développeur web & mobile expert en expériences premium.",
  metadataBase: new URL("https://ousseynou-diop.dev"),
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
  openGraph: {
    title: "Ousseynou Diop | Développeur Web & Mobile",
    description:
      "Solutions digitales haut de gamme, applications mobiles et expériences web immersives.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${jakarta.variable} antialiased`}>
      <body className="theme-body">{children}</body>
    </html>
  );
}
