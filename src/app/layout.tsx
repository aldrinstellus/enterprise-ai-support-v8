import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Enterprise AI Support V8 - Testing Sandbox | Port 3006",
  description: "Testing sandbox cloned from V6 for safe experimentation",
  keywords: ["support", "ticketing", "AI", "dashboard", "analytics", "testing", "sandbox"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
      </head>
      <body className="h-screen overflow-hidden bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
