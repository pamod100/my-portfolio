import type { Metadata } from "next";
import { themeBootstrap, themeStyle, themeStyleId } from "@/lib/theme";
import Snowfall from "../components/Snowfall";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pamod Dhananjana — Software Engineer",
  description:
    "Software Engineer and Data Science undergraduate with experience in Java, Android development, full-stack web applications, and software quality assurance. Based in Sri Lanka.",
  openGraph: {
    title: "Pamod Dhananjana — Software Engineer",
    description:
      "Software Engineer and Data Science undergraduate with experience in Java, Android development, full-stack web applications, and software quality assurance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <style id={themeStyleId}>{themeStyle}</style>
        <script
          dangerouslySetInnerHTML={{ __html: themeBootstrap }}
        />
      </head>

      <body>
        <Snowfall />
        {children}
      </body>
    </html>
  );
}