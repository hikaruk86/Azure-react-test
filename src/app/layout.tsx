import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ブログサービス課題",
  description: "Next.jsを利用したブログサービス課題です。",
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
