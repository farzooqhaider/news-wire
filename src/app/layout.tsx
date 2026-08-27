import type { Metadata } from "next";
import Providers from "./providers";



export const metadata: Metadata = {
  title: "NewsWire — Stay Informed",
  description:
    "The latest global updates, delivered with clarity and focus. Experience journalism that respects your time and intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
