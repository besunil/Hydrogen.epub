import "./globals.css";

export const metadata = {
  title: "My Library — EPUB Reader",
  description: "Personal Kindle-inspired EPUB reading platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}