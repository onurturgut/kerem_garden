import type {Metadata} from 'next';
import {Cormorant_Garamond, Manrope} from 'next/font/google';
import {Toaster} from '@/components/ui/sonner';
import {DemoProvider} from '@/services/demo';
import {InitialLoader} from '@/components/shared/initial-loader';
import '@/styles.css';

const heading = Cormorant_Garamond({subsets: ['latin', 'latin-ext'], variable: '--font-heading'});
const body = Manrope({subsets: ['latin', 'latin-ext'], variable: '--font-body'});

export const metadata: Metadata = {
  title: {default: 'Botanik Kerem Garden', template: '%s | Botanik Kerem Garden'},
  description: 'Elazığ Botanik Kerem Garden kır düğünü ve organizasyon salonu.',
  icons: {icon: '/icon.png', apple: '/icon.png'},
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="tr"><body className={`${heading.variable} ${body.variable}`}><InitialLoader/><DemoProvider>{children}<Toaster richColors/></DemoProvider></body></html>;
}
