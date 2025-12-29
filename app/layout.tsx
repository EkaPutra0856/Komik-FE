import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Kita gunakan font Inter (standar V0/Shadcn)
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Komik Mirror",
  description: "Platform baca komik terbaik",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Hapus logika useState/useEffect di sini. 
            Biarkan ThemeProvider di page.tsx yang mengurusnya */}
        {children}
      </body>
    </html>
  );
}