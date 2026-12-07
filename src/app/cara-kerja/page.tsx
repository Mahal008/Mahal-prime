import { MainLayout } from '@/components/layout/main-layout';
import { HowItWorksSection } from '@/components/home/how-it-works-section';
import { TrustSection } from '@/components/home/trust-section';

export default function CaraKerjaPage() {
  return (
    <MainLayout>
      <div className="pt-20">
        <HowItWorksSection />
        <TrustSection />
      </div>
    </MainLayout>
  );
}
