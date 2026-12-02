import type { Metadata, Viewport } from 'next';
import { DirectionProvider } from '@/components/ui/direction';
import { SceneBackground } from '@/components/dashboard/scene-background';
import './globals.css';
import { SkipLink } from '@/components/dashboard/skip-link';

export const metadata: Metadata = {
  title: 'نقره | داشبورد فروشگاه',
  description: 'داشبورد فارسی مدیریت فروشگاه'
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({children}: Readonly<{children:React.ReactNode}>) {
  return <html lang="fa" dir="rtl"><body><SkipLink/><DirectionProvider dir="rtl"><SceneBackground/>{children}</DirectionProvider></body></html>;
}
