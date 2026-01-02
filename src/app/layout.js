import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  title: "For Muskan 💖",
  description: "A special confession made with love, just for you Muskan ✨",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
