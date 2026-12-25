import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  PhoneCall,
  Plus,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { StudentReportList } from "@/features/reports/components/student-report-list";
import { requireUser } from "@/lib/permissions";
import { cn } from "@/lib/utils";
import { listReportsForStudent } from "@/server/services/report-service";

export const metadata: Metadata = {
  title: "Student Dashboard · Soro",
  description: "Track and manage your submitted campus incident reports and safety inquiries.",
};

export default function StudentDashboardPage() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8 pb-12">
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}

async function DashboardContent() {
  const user = await requireUser("/dashboard");
  const reports = await listReportsForStudent(user);

  const total = reports.length;
  const received = reports.filter((r) => r.status === "RECEIVED").length;
  const inProgress = reports.filter((r) => r.status === "IN_PROGRESS").length;
  const resolved = reports.filter((r) => r.status === "RESOLVED").length;

  return (
    <>
      {/* Safety Notice Banner */}
      <aside
        aria-label="Campus emergency notice"
        className="flex flex-col gap-3 rounded-2xl border border-gold/40 bg-light-gold/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 shadow-2xs"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-[#0B2A66]"
            aria-hidden="true"
          />
          <div className="text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <strong className="font-semibold text-ink">
                OAU Campus Fire & Rescue Hotline
              </strong>
              <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900 border border-amber-300">
                Fire & Rescue Only
              </span>
            </div>
            <p className="text-text-secondary mt-0.5 text-xs sm:text-sm">
              08162214241 is strictly for active fires or rescue hazards. For medical, harassment, or general emergency response, view the directory.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 pt-1 sm:pt-0">
          <a
            href="tel:08162214241"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "border-danger/30 bg-white font-semibold text-danger hover:bg-red-50 text-xs sm:text-sm shadow-2xs",
            )}
          >
            <PhoneCall className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            08162214241
          </a>
          <Link
            href="/emergency"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "text-xs font-semibold text-[#1A56C8] underline-offset-4 hover:underline",
            )}
          >
            Directory
          </Link>
        </div>
      </aside>

      {/* Overview Metric Stats (FixOAU 4-card Grid) */}
      <section aria-labelledby="metrics-heading">
        <h2 id="metrics-heading" className="sr-only">
          Report summary statistics
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-4">
          {/* Total Reports */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#DCE4F3] bg-white p-4 sm:p-5 shadow-xs transition-all hover:border-[#1A56C8]/40 hover:shadow-sm">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#E3EDFF] text-[#1A56C8]">
              <FileText className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#5B6885]">Total Reports</p>
              <strong className="text-2xl font-extrabold text-[#0B2A66] tabular-nums sm:text-3xl">
                {total}
              </strong>
            </div>
          </div>

          {/* Received / Pending */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#DCE4F3] bg-white p-4 sm:p-5 shadow-xs transition-all hover:border-amber-400/50 hover:shadow-sm">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3D6] text-[#8A5B00]">
              <Clock className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#5B6885]">Received</p>
              <strong className="text-2xl font-extrabold text-[#8A5B00] tabular-nums sm:text-3xl">
                {received}
              </strong>
            </div>
          </div>

          {/* In Progress */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#DCE4F3] bg-white p-4 sm:p-5 shadow-xs transition-all hover:border-indigo-400/50 hover:shadow-sm">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#EDE7FF] text-[#6B4EE6]">
              <Clock className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#5B6885]">In Progress</p>
              <strong className="text-2xl font-extrabold text-[#6B4EE6] tabular-nums sm:text-3xl">
                {inProgress}
              </strong>
            </div>
          </div>

          {/* Resolved */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#DCE4F3] bg-white p-4 sm:p-5 shadow-xs transition-all hover:border-emerald-400/50 hover:shadow-sm">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#DDF3E5] text-[#15803D]">
              <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#5B6885]">Resolved</p>
              <strong className="text-2xl font-extrabold text-[#15803D] tabular-nums sm:text-3xl">
                {resolved}
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* Reports List Section (FixOAU Panel Layout) */}
      <section
        aria-labelledby="reports-list-heading"
        className="flex flex-col gap-6 rounded-2xl border border-[#DCE4F3] bg-white p-5 sm:p-6 lg:p-7 shadow-xs"
      >
        <div className="flex flex-col gap-1 border-b border-border/70 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="reports-list-heading" className="text-lg font-bold text-[#0B2A66] sm:text-xl">
              Recent Incident Reports
            </h2>
            <p className="text-xs text-[#5B6885]">
              Real-time verified status updates, responder milestones, and evidence history.
            </p>
          </div>

          <Link
            href="/report/new"
            className="mt-2 sm:mt-0 inline-flex items-center gap-2 self-start rounded-xl bg-[#1A56C8] hover:bg-[#0F3D96] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New report</span>
          </Link>
        </div>

        <StudentReportList reports={reports} />
      </section>
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div
      className="flex flex-col gap-6 sm:gap-8"
      aria-busy="true"
      aria-label="Loading student dashboard"
    >
      <div className="h-20 rounded-2xl bg-surface-muted animate-pulse" />

      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 rounded-2xl border border-border bg-white animate-pulse" />
        ))}
      </div>

      <div className="h-80 rounded-2xl border border-border bg-white animate-pulse" />
    </div>
  );
}
