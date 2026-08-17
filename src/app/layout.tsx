import type { Metadata } from 'next';
import { Source_Serif_4, Inter } from 'next/font/google';
import './globals.css';

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aditya Aggarwal | Software Engineer',
  description:
    'Aditya Aggarwal is a Computer Science graduate from Michigan State University building reliable backend systems, APIs, and data-driven applications.',
  openGraph: {
    title: 'Aditya Aggarwal | Software Engineer',
    description:
      'Computer Science graduate (AI concentration) focused on software engineering, backend systems, and data-driven applications.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sourceSerif.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
