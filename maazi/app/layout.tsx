import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maazi - Fashion E-commerce",
  description: "Shop the latest trends in men's and women's clothing",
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
