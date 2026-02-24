// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import { JetBrains_Mono } from 'next/font/google';
import Providers from './providers';
import { SiteFooter, SiteHeader } from './components/site-chrome';

const JetBrainsMonoFont = JetBrains_Mono({
  display: 'swap',
  variable: '--font-monospace',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Satwik Varma Mudunuri',
  description: 'Software Developer | Passionate about code, design & problem-solving | Germany.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${JetBrainsMonoFont.variable}`}>
        <Providers>
          <SiteHeader />

          <main className="flex-1">{children}</main>

          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
