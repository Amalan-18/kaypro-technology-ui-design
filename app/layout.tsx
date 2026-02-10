import './globals.css';
import Header from './components/Header';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kaypro',
  description: 'Kaypro website demo',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        
      </body>
    </html>
  );
}
