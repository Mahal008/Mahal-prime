import { MainLayout } from '@/components/layout/main-layout';
import { HeroSection } from '@/components/home/hero-section';
import { CampusSection } from '@/components/home/campus-section';
import { FeaturedSection } from '@/components/home/featured-section';
import { HowItWorksSection } from '@/components/home/how-it-works-section';
import { TrustSection } from '@/components/home/trust-section';
import { OwnerCtaSection } from '@/components/home/owner-cta-section';

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <CampusSection />
      <FeaturedSection />
      <HowItWorksSection />
      <TrustSection />
      <OwnerCtaSection />
    </MainLayout>
  );
}
