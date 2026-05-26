import type { Metadata } from "next";
import "./globals.css";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "BidPilot";

export const metadata: Metadata = {
  title: `${appName} | Swarms-Powered Bid Analysis`,
  description:
    "Turn RFPs, tenders, grants, procurement notices, and client briefs into go/no-go decisions and proposal starter packs."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
