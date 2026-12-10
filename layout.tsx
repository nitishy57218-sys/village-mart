import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Village Mart | Apne Gaon Ki Apni Dukaan', description: 'Fresh vegetables and daily essentials from your neighbourhood shops.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
