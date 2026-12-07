'use client';

import * as React from 'react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { LogoSearchLoader, RoleJourneyGate } from '@/components/ui/brand-logo';

type UserRole = 'renter' | 'owner' | 'admin';

interface UserInfo {
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
}

interface MainLayoutProps {
  children: React.ReactNode;
  user?: UserInfo | null;
}

export function MainLayout({ children, user }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col font-serif">
      <RoleJourneyGate />
      <LogoSearchLoader />
      <Header user={user} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default MainLayout;
