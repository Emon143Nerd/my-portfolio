import type { Metadata, Viewport } from "next";
import "@fontsource-variable/unbounded/wght.css";
import "@fontsource-variable/instrument-sans/wght.css";
import "./globals.css";

const title = "Emon Bepari, software engineer building AI systems";
const description =
  "Portfolio of Emon Bepari: AI agents and automation, computer vision, full-stack software, IoT hardware and 3D mobile games. Computer science graduate of United International University, Dhaka.";

export const metadata: Metadata = {
  metadataBase: new URL("https://my-portfolio-weld-zeta-76.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/emon.jpeg"] },
};

export const viewport: Viewport = { themeColor: "#060a1f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
