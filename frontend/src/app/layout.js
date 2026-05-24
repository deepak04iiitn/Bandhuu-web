import { Be_Vietnam_Pro, Newsreader, Work_Sans } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "BANDHUU - Waitlist",
  description:
    "A curated network for those who move. Reconnect with the cultural nuances of home, wherever you are.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body
        className={`${beVietnamPro.variable} ${newsreader.variable} ${workSans.variable} bg-background text-on-background min-h-screen overflow-x-hidden selection:bg-primary selection:text-on-primary font-body-md`}
      >
        {children}
      </body>
    </html>
  );
}
