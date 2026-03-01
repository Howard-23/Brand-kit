import type { Metadata } from 'next';
import { ThemeProvider } from '@/lib/ThemeProvider';
import '@/styles/globals.css';
import '@/styles/components.css';
import Navbar from '@/components/layout/Navbar';

export const metadata: Metadata = {
  title: 'BrandKit - Design System Showcase',
  description: 'A comprehensive design system showcase with tokens, components, and live customization',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
