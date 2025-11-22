import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Printer",
  description: "Simple product label printer application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
