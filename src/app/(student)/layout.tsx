import { Suspense, type ReactNode } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getCurrentUser } from "@/lib/permissions";

export default function StudentLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<DashboardShell role="student" user={null}>{children}</DashboardShell>}>
      <StudentLayoutContent>{children}</StudentLayoutContent>
    </Suspense>
  );
}

async function StudentLayoutContent({ children }: { children: ReactNode }) {
  const user = await getCurrentUser().catch(() => null);

  return (
    <DashboardShell role="student" user={user}>
      {children}
    </DashboardShell>
  );
}
