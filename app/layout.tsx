import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AnonySphere - Decentralized Social Hub for Web3 Insiders',
  description: 'A decentralized social platform for Web3 insiders to connect, monetize, and collaborate anonymously with real-time cross-lingual communication.',
  keywords: ['Web3', 'DeFi', 'Social', 'Decentralized', 'Anonymous', 'Blockchain'],
  authors: [{ name: 'AnonySphere Team' }],
  openGraph: {
    title: 'AnonySphere',
    description: 'Decentralized Social Hub for Web3 Insiders',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
