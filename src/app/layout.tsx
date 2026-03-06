import './globals.css';
import type { Metadata } from 'next';
import { NotificationProvider } from '@/components/ui/notification-context';

export const metadata: Metadata = {
  title: 'Cooperativa Financiera',
  description: 'Sistema administrativo modular'
};

export default function RootLayout({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <html lang="es">
      <body>
        <NotificationProvider>{children}</NotificationProvider>
      </body>
    </html>
  );
}
