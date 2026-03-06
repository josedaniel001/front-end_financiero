import { MainLayout } from '@/components/layout/main-layout';

export default function DashboardLayout({ children }: { children: React.ReactNode }): JSX.Element {
  return <MainLayout>{children}</MainLayout>;
}
