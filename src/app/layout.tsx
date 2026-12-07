import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Park — Intelligent Parking Management Platform",
  description:
    "Smart Park is an enterprise parking operations platform built on Go and Kratos microservices, offering automated ANPR entry/exit, billing rules, payments, and live analytics.",
  keywords: [
    "parking management",
    "smart parking",
    "ANPR license plate recognition",
    "automated billing",
    "EV charging",
    "parking operations",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
