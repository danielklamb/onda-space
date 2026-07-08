import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { MenuBar } from "@/components/os/MenuBar";
import { WindowLayer } from "@/components/os/WindowLayer";
import { Dock } from "@/components/os/Dock";
import { AudioEngine } from "@/components/player/AudioEngine";
import { CommandPalette } from "@/components/os/CommandPalette";
import { EntryPortal } from "@/components/atmosphere/EntryPortal";
import { NowPlayingBar } from "@/components/player/NowPlayingBar";
import { AuthProvider } from "@/components/auth/AuthProvider";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Onda Space",
  description:
    "Most platforms distribute sound. We distribute meaning. A cultural universe centered on emotional resonance, contextual depth, and identity through sound.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable} h-full antialiased`}>
      <body className="min-h-full">
        <AuthProvider>
        <div className="desk-wallpaper" aria-hidden />
        <MenuBar />
        <main className="pt-12 pb-24">{children}</main>
        <WindowLayer />
        <Dock />
        <AudioEngine />
        <CommandPalette />
        <EntryPortal />
        <NowPlayingBar />
        </AuthProvider>
      </body>
    </html>
  );
}
