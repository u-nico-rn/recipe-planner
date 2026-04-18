import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Recipe Planner",
  description: "Your personal recipe collection",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50 font-sans">
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-14">
            <Link href="/recipes" className="font-bold text-gray-900 text-lg tracking-tight">
              🍳 Recipe Planner
            </Link>
            <div className="flex gap-4 text-sm font-medium">
              <Link href="/recipes" className="text-gray-600 hover:text-orange-600 transition-colors">
                All Recipes
              </Link>
              <Link
                href="/recipes/new"
                className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-lg transition-colors"
              >
                + Add Recipe
              </Link>
            </div>
          </div>
        </nav>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
