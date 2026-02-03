import AppShell from '@/components/shell/AppShell';
import Composer from '@/components/composer/Composer';
import HomeTabs from '@/components/home/HomeTabs';

export default function Home() {
  return (
    <AppShell composer={<Composer />}>
      <HomeTabs />
    </AppShell>
  );
}
