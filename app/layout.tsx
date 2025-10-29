import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HoneyDo - Household Task Manager for Couples",
  description: "Manage household tasks together with your partner",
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
