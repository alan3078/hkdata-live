import type { Metadata } from "next";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import "./globals.css";
import { QueryProvider } from "@/providers/QueryProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { WelcomeWrapper } from "@/components/layout/WelcomeWrapper";

config.autoAddCss = false;

export const metadata: Metadata = {
  title: "HK DataFlow - 香港數據視覺化平台",
  description: "香港醫院管理局開放數據視覺化平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-HK" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider defaultTheme="dark">
          <QueryProvider>
            <div className="flex min-h-screen">
              <Sidebar />
              <main className="flex-1 overflow-auto bg-background">
                {children}
              </main>
            </div>
            <WelcomeWrapper />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
