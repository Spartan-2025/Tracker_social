import "./globals.css";

export const metadata = {
  title: "Social Media Tracker",
  description: "Team social media planning and approval tracker",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 antialiased">{children}</body>
    </html>
  );
}