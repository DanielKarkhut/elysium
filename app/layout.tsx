import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const oxanium = localFont({
  src: "./fonts/oxanium.ttf",
  weight: "200 800",
  variable: "--font-oxanium",
  display: "swap",
});

// The home screen's display face (everything there but the roles line).
const alienRobot = localFont({
  src: "./fonts/alien-robot.ttf",
  variable: "--font-alien-robot",
  display: "swap",
});

export const metadata: Metadata = {
  // The live address, so link previews (iMessage and others) always point at the real site.
  metadataBase: new URL("https://elysium-ny.net"),
  title: "Elysium",
  description: "Reserve your time at Elysium. Sound Recording Field & Creative Abyss.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oxanium.variable} ${alienRobot.variable} min-h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
