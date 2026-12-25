import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
} from "lucide-react";
import { ListSkeleton, ReportList } from "@/features/admin/components/report-list";
import { requireAdmin } from "@/lib/permissions";
import { getReportOverview } from "@/server/services/admin-report-service";

export const metadata: Metadata = { title: "Admin Overview · Soro" };

export default function AdminOverviewPage() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8 pb-12">
      <Suspense fallback={<OverviewSkeleton />}>
        <Overview />
      </Suspense>
    </div>
  );
}

async function Overview() {
  const admin = await requireAdmin("/admin");
  const { total, byStatus, openUrgentCount, urgentQueue, recentReports } =
    await getReportOverview(admin);

  const stats = [
    {
      label: "Total Reports",
      value: total,
      href: "/admin/reports",
      icon: FileText,
      bg: "bg-[#E3EDFF]",
      text: "text-[#1A56C8]",
      hoverBorder: "hover:border-[#1A56C8]/40",
    },
    {
      label: "Received",
      value: byStatus.RECEIVED,
      href: "/admin/reports?status=RECEIVED",
      icon: Clock,
      bg: "bg-[#FFF3D6]",
      text: "text-[#8A5B00]",
      hoverBorder: "hover:border-amber-400/50",
    },
    {
      label: "In Progress",
      value: byStatus.IN_PROGRESS,
      href: "/admin/reports?status=IN_PROGRESS",
      icon: Clock,
      bg: "bg-[#EDE7FF]",
      text: "text-[#6B4EE6]",
      hoverBorder: "hover:border-indigo-400/50",
    },
    {
      label: "Resolved",
      value: byStatus.RESOLVED,
      href: "/admin/reports?status=RESOLVED",
      icon: CheckCircle2,
      bg: "bg-[#DDF3E5]",
      text: "text-[#15803D]",
      hoverBorder: "hover:border-emerald-400/50",
    },
  ];

  return (
    <>
      {/* 4-Card Metric Grid (FixOAU SCRMS Admin Design) */}
      <section aria-labelledby="counts-heading">
        <h2 id="counts-heading" className="sr-only">
          Report counts
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <li key={stat.label}>
                <Link
                  href={stat.href}
                  className={`flex items-center gap-3.5 rounded-2xl border border-[#DCE4F3] bg-white p-4 sm:p-5 shadow-xs transition-all ${stat.hoverBorder} hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
                >
                  <div
                    className={`flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl ${stat.bg} ${stat.text}`}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-[#5B6885]">
                      {stat.label}
                    </span>
                    <strong className="block text-2xl font-extrabold tabular-nums text-ink sm:text-3xl">
                      {stat.value}
                    </strong>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Urgent Attention Queue (if any) */}
      {openUrgentCount > 0 && (
        <section
          aria-labelledby="urgent-heading"
          className="flex flex-col gap-4 rounded-2xl border border-red-200 bg-red-50/40 p-5 sm:p-6 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-red-200/60 pb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-danger" aria-hidden="true" />
              <h2 id="urgent-heading" className="text-base sm:text-lg font-bold text-danger">
                Needs Immediate Attention ({openUrgentCount} open urgent)
              </h2>
            </div>
            <span className="text-xs font-semibold text-danger">
              High priority incidents
            </span>
          </div>
          <ReportList reports={urgentQueue} />
        </section>
      )}

      {/* Recent Reports Panel */}
      <section
        aria-labelledby="recent-heading"
        className="flex flex-col gap-5 rounded-2xl border border-[#DCE4F3] bg-white p-5 sm:p-6 lg:p-7 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-4">
          <div>
            <h2 id="recent-heading" className="text-lg font-bold text-[#0B2A66] sm:text-xl">
              Recent Incident Reports
            </h2>
            <p className="text-xs text-[#5B6885]">
              Latest submissions across student hostels, academic faculties, and campus zones.
            </p>
          </div>
          <Link
            href="/admin/reports"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1A56C8] hover:text-[#0F3D96] transition-colors"
          >
            All reports <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        {recentReports.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[#DCE4F3] bg-white p-8 text-center text-sm text-[#5B6885]">
            No reports have been submitted yet.
          </p>
        ) : (
          <ReportList reports={recentReports} />
        )}
      </section>
    </>
  );
}

function OverviewSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading overview">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-24 rounded-2xl border border-border bg-white animate-pulse" />
        ))}
      </div>
      <ListSkeleton rows={3} />
    </div>
  );
}
