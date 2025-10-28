import type { Metadata } from "next";
import "./globals.css";
import { MusicPlayerProvider } from "@/context/MusicPlayerContext";
import Navbar from "@/components/Navbar";
import MusicPlayer from "@/components/MusicPlayer";

export const metadata: Metadata = {
  title: "Gourmet Music - 音楽で楽しむグルメ体験",
  description: "Apple Music風のインターフェースで店舗の楽曲を楽しむ、新感覚グルメサイト",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        <MusicPlayerProvider>
          <Navbar />
          <main className="pt-16 pb-24 min-h-screen">
            {children}
          </main>
          <MusicPlayer />
        </MusicPlayerProvider>
      </body>
    </html>
  );
}
