import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import AppLayout from "@/components/AppLayout";

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "KidLearn VN - Học tập tương tác cho bé",
  description: "Ứng dụng học tập tương tác vui nhộn cho trẻ từ 1-5 tuổi với trò chơi lật thẻ và nối hình.",
  keywords: ["giáo dục", "trẻ em", "mầm non", "học tiếng việt", "học tiếng anh", "trò chơi trí tuệ"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full font-outfit">
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
