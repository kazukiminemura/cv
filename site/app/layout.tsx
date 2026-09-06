import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Kazuki Minemura | AI Engineering & Performance — CV',
  description:
    'Kazuki Minemuraの職歴・研究・開発実績。AI推論最適化、GPU/XPU、Computer Vision、AI PCアプリケーション開発。',
  robots: { index: false, follow: false },
  icons: { icon: './favicon.svg' },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
