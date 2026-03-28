import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "浙江咕咚科技有限公司 | Gudong Technology",
  description: "浙江咕咚科技有限公司 - 专注AI智能与沉浸式技术创新 | Gudong Technology - AI Intelligence & Immersive Innovation",
  keywords: "浙江咕咚科技, AI人工智能, 沉浸式体验, 科技创新, Gudong Technology, AI, Immersive Tech",
  authors: [{ name: "Gudong Technology" }],
  openGraph: {
    title: "浙江咕咚科技有限公司",
    description: "让创新无处不在 | Making Innovation Everywhere",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0a0a0f] text-[#f0f0f5] antialiased">
        {children}
      </body>
    </html>
  );
}
