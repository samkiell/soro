"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  LogIn,
  ShieldCheck,
  UserPlus,
  Zap,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ReportForm } from "@/features/reports/components/report-form";
import { cn } from "@/lib/utils";

type ReportMode = "select" | "guest";

export function ReportEntryGate({ initialMode }: { initialMode?: string }) {
  const searchParams = useSearchParams();
  const queryMode = searchParams.get("mode");

  const [mode, setMode] = useState<ReportMode>(
    queryMode === "guest" || initialMode === "guest" ? "guest" : "select",
  );

  if (mode === "guest") {
    return <ReportForm isGuest={true} onBackToOptions={() => setMode("select")} />;
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Selection Card Container */}
      <div className="rounded-xl border border-border bg-white p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col gap-1 border-b border-border pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand">
            Reporting Options
          </span>
          <h2 className="text-xl font-bold text-ink sm:text-2xl">
            How would you like to report?
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            In an emergency, every second matters. You can report immediately without creating an account, or log in to link this report to your student dashboard.
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {/* Option 1: Report Without an Account (Guest Mode) */}
          <div className="relative flex flex-col justify-between rounded-xl border-2 border-gold/70 bg-warm-cream/30 p-5 shadow-2xs transition-all hover:border-gold hover:shadow-xs">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/20 text-brand">
                  <Zap className="h-5 w-5 text-brand" />
                </div>
                <span className="rounded-full bg-gold/30 px-2 py-0.5 text-[10px] font-bold text-brand uppercase tracking-wider">
                  Emergency Fast-Track
                </span>
              </div>
              <h3 className="mt-2 text-base font-bold text-brand">
                Report Without an Account
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                No signup or login required. Submit immediately in an emergency. You will receive a private tracking reference code.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => setMode("guest")}
              className="mt-5 w-full bg-brand text-white hover:bg-brand-hover text-xs font-semibold shadow-xs"
            >
              Continue as Guest <ArrowRight className="ml-1.5 h-3.5 w-3.5 text-gold" />
            </Button>
          </div>

          {/* Option 2: Sign In */}
          <div className="relative flex flex-col justify-between rounded-xl border border-border bg-white p-5 shadow-2xs transition-all hover:border-brand/40">
            <div className="flex flex-col gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <LogIn className="h-5 w-5 text-brand" />
              </div>
              <h3 className="mt-2 text-base font-bold text-ink">
                Sign In to Existing Account
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Already registered? Sign in so this report is permanently linked to your student dashboard and status history.
              </p>
            </div>
            <Link
              href="/login?callbackUrl=/report/new"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "mt-5 w-full text-xs font-semibold border-border hover:bg-surface-muted",
              )}
            >
              Sign In & Report
            </Link>
          </div>

          {/* Option 3: Create Account */}
          <div className="relative flex flex-col justify-between rounded-xl border border-border bg-white p-5 shadow-2xs transition-all hover:border-brand/40">
            <div className="flex flex-col gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                <UserPlus className="h-5 w-5 text-emerald-800" />
              </div>
              <h3 className="mt-2 text-base font-bold text-ink">
                Create a Student Account
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Register a new account in under 60 seconds to easily manage multiple reports and receive campus safety alerts.
              </p>
            </div>
            <Link
              href="/register?callbackUrl=/report/new"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "mt-5 w-full text-xs font-semibold border-border hover:bg-surface-muted",
              )}
            >
              Register & Report
            </Link>
          </div>
        </div>

        {/* Confidentiality Footer Notice */}
        <div className="mt-6 flex items-center gap-2 border-t border-border/80 pt-4 text-xs text-text-muted">
          <ShieldCheck className="h-4 w-4 text-brand shrink-0" />
          <span>
            Every report submitted on Soro — whether as a guest or with an account — is encrypted and handled with strict confidentiality.
          </span>
        </div>
      </div>
    </div>
  );
}
