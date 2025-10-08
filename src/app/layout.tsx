import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "MyStory - Đọc truyện hay",
  description: "Nền tảng đọc truyện và sáng tác truyện hàng đầu",
  icons: {
    icon: [
      { url: '/assets/logo/logo.jpg', type: 'image/jpeg' },
    ],
    apple: [
      { url: '/assets/logo/logo.jpg', type: 'image/jpeg' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.variable} antialiased font-sans`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
