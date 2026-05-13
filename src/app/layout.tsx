import type { Metadata } from "next";
import { Geist, Geist_Mono, Libre_Caslon_Text, Hanken_Grotesk, Bodoni_Moda } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { NewGameProvider } from "@/context/NewGameContext";
import { PersistentHeader } from "@/components/PersistentHeader";
import "./globals.css";
import "./game.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const libreCaslon = Libre_Caslon_Text({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-display",
});

const hankenGrotesk = Hanken_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ui",
});

const bodoniModa = Bodoni_Moda({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-bodoni",
});

export const metadata: Metadata = {
  title: "Sudoku",
  description: "An editorial sudoku experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${libreCaslon.variable} ${hankenGrotesk.variable} ${bodoniModa.variable}`}
    >
      <body>
        <ThemeProvider>
          <AuthProvider>
            <NewGameProvider>
              <PersistentHeader />
              {children}
            </NewGameProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
