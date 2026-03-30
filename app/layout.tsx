import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claude Invaders 🤖 | Anthropic Edition",
  description: "Space Invaders game featuring Claude mascot characters. Shoot down the adorable Claude invaders!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
