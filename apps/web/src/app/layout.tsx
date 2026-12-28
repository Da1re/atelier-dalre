import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Loading } from "@/components/layout/loading";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { pageMetadata, SITE_URL } from "@/models/site-meta";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata(
    "Dalre | Frontend Developer",
    "디자인 시스템과 공통 모듈을 만들고 운영하는 FE 개발자 유수빈의 포트폴리오",
  ),
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange>
          <Loading />
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}