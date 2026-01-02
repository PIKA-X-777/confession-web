import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata = {
  title: "For Muskan 💖",
  description: "A special confession made with love, just for you Muskan ✨",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased`}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
