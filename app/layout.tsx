import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Orgchart - Firemní struktura",
  description: "Interní aplikace pro zobrazení a správu firemní struktury",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body className="font-sans antialiased">
        <Providers>
          <div className="flex flex-col h-screen">
            <Header />
            <main className="flex-1 overflow-hidden">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
