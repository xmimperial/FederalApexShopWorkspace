
import type {Metadata} from 'next';
import {SpeedInsights} from '@vercel/speed-insights/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Federal Apex Shop Workspace | Modern Productivity Suite',
  description: 'Create, edit, and collaborate in the cloud with Federal Apex Shop Online Suite.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen bg-background text-foreground">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
