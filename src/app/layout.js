import { DM_Serif_Display, DM_Mono } from "next/font/google";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Piyanshu Agrawal | Senior Product Manager",
  description:
    "Senior Product Manager with 10+ years of experience, 7+ of them in product. I've owned AI features and B2B platforms from discovery to launch, and I prototype with Claude Code and Cursor. Based in Noida and available immediately.",
  openGraph: {
    title: "Piyanshu Agrawal | Senior Product Manager",
    description:
      "Senior Product Manager with 10+ years of experience, 7+ of them in product. I've owned AI features and B2B platforms from discovery to launch, and I prototype with Claude Code and Cursor. Based in Noida and available immediately.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSerifDisplay.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
