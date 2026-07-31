import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deerngo Bot | Viewer Contribution Leaderboard",
  description: "Viewer contribution leaderboard for the @Deer_NGO community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="deerngo">
      <body>{children}</body>
    </html>
  );
}


