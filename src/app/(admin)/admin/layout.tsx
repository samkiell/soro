import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getCurrentUser } from "@/lib/permissions";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<DashboardShell role="admin" user={null}>{children}</DashboardShell>}>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  );
}

async function AdminLayoutContent({ children }: { children: ReactNode }) {
  const user = await getCurrentUser().catch(() => null);

  return (
    <DashboardShell role="admin" user={user}>
      {children}
    </DashboardShell>
  );
}
