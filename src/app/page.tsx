import Link from "next/link";
import Image from "next/image";
import {
  Shield,
  ShieldCheck,
  PhoneCall,
  Lock,
  ArrowRight,
  EyeOff,
  Clock,
  AlertTriangle,
  MapPin,
  Building2,
  Flame,
  Activity,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex flex-col bg-page-bg">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-white via-warm-cream/40 to-warm-cream py-14 sm:py-20 lg:py-24">
        {/* Subtle geometric grid backdrop */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(#2E1A72 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Content Column */}
            <div className="flex flex-col items-start lg:col-span-7">
              {/* Institution Trust Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-3.5 py-1 text-xs font-semibold text-brand shadow-2xs">
                <ShieldCheck className="h-4 w-4 text-brand" />
                <span>Obafemi Awolowo University · Campus Safety Portal</span>
              </div>

              {/* Main Headline */}
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-brand sm:text-5xl lg:text-6xl">
                Report incidents securely.
                <span className="block text-gold">We take swift action.</span>
              </h1>

              {/* Subtext */}
              <p className="mt-4 max-w-xl text-base text-text-secondary sm:text-lg leading-relaxed">
                Soro bridges Great Ife students and campus security responders. Log safety issues, hostel hazards, or emergencies in seconds with 100% confidential reporting and real-time investigation tracking.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
                <Link href="/report/new" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full bg-brand text-white font-semibold hover:bg-brand-hover shadow-sm sm:w-auto px-6 h-12"
                  >
                    Report an Incident
                    <ArrowRight className="ml-2 h-4 w-4 text-gold" />
                  </Button>
                </Link>
                <Link href="/emergency" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-border bg-white text-brand font-semibold hover:bg-surface-muted shadow-2xs sm:w-auto px-6 h-12"
                  >
                    <PhoneCall className="mr-2 h-4 w-4 text-danger" />
                    Emergency Directory
                  </Button>
                </Link>
              </div>

              {/* Privacy & Confidentiality Guarantee */}
              <div className="mt-6 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-text-muted">
                <div className="flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-brand" />
                  <span>End-to-end privacy</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <EyeOff className="h-3.5 w-3.5 text-brand" />
                  <span>Anonymous option supported</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                  <span>Official audit logs</span>
                </div>
              </div>
            </div>

            {/* Right Column: Realistic Live Case Tracker Preview */}
            <div className="flex justify-center lg:col-span-5">
              <div className="w-full max-w-md rounded-xl border border-border bg-white p-5 sm:p-6 shadow-md transition-shadow hover:shadow-lg">
                {/* Tracker Card Header */}
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="relative flex h-8 w-8 items-center justify-center rounded-md bg-brand text-gold">
                      <Image
                        src="/logo.png"
                        alt="OAU Crest"
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">Live Tracking</span>
                      <p className="text-sm font-bold text-brand">Case #OAU-2026-0814</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 border border-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Active Triage
                  </span>
                </div>

                {/* Progress Stepper */}
                <div className="mt-4 rounded-lg bg-surface-muted p-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="flex items-center gap-1 text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Received
                    </span>
                    <span className="flex items-center gap-1 text-amber-700">
                      <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" /> Investigating
                    </span>
                    <span className="text-text-muted">Resolved</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-border overflow-hidden">
                    <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-emerald-500 to-amber-500" />
                  </div>
                </div>

                {/* Incident Detail Preview */}
                <div className="mt-4 space-y-3 text-xs">
                  <div className="rounded-md border border-border/70 p-3 bg-white">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-brand">Campus Infrastructure Hazard</span>
                      <Badge variant="urgencyHigh">High</Badge>
                    </div>
                    <p className="mt-1 text-text-secondary">
                      Faulty high-voltage breaker spark reported near Mozambique Hall quadrangle walkway.
                    </p>
                    <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-border/50 text-[11px] text-text-muted">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-brand" /> Mozambique Hall
                      </span>
                      <span className="flex items-center gap-1 font-medium text-brand">
                        <EyeOff className="h-3 w-3" /> Anonymous Student
                      </span>
                    </div>
                  </div>

                  {/* Dispatch Update Log */}
                  <div className="flex items-start gap-2.5 rounded-md bg-amber-50/60 border border-amber-200/70 p-2.5 text-amber-950">
                    <Clock className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
                    <div>
                      <p className="font-semibold text-amber-900 text-[11px]">Security Dispatcher Update</p>
                      <p className="mt-0.5 text-[11px] text-amber-800 leading-tight">
                        Maintenance unit and security personnel on site for isolation and perimeter protection.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Sub-action */}
                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs">
                  <span className="text-text-muted">Have a report token?</span>
                  <Link href="/dashboard" className="font-semibold text-brand hover:underline flex items-center gap-1">
                    Track status <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Trust Guarantees & Pillars */}
      <section className="bg-white py-10 border-b border-border shadow-2xs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Pillar 1 */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <EyeOff className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-brand">100% Confidential</h2>
                <p className="mt-0.5 text-xs text-text-secondary leading-relaxed">
                  Submit sensitive reports with reporter identity protected and optional anonymity.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-brand">Campus-Wide Coverage</h2>
                <p className="mt-0.5 text-xs text-text-secondary leading-relaxed">
                  Covers all 13 Halls of Residence, Faculties, Central Campus, and staff quarters.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-brand">Direct Response Protocol</h2>
                <p className="mt-0.5 text-xs text-text-secondary leading-relaxed">
                  Authorized security personnel review submissions with verified audit logging.
                </p>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-brand">Transparent Progress</h2>
                <p className="mt-0.5 text-xs text-text-secondary leading-relaxed">
                  Track the entire lifecycle from Received to In Progress and final Resolution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Explorer: What Can You Report? */}
      <section className="bg-warm-cream/30 py-16 sm:py-20 border-b border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-gold">Incident Categories</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
              What Can You Report on Soro?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-text-secondary sm:text-base">
              From physical campus hazards to theft and welfare concerns, Soro provides a structured channel to report incidents without friction.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Category 1 */}
            <Card className="border-border bg-white hover:border-gold hover:shadow-xs transition-all">
              <CardHeader className="p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                  <FileText className="h-5 w-5" />
                </div>
                <CardTitle className="mt-3 text-base font-bold text-brand">Theft & Lost Property</CardTitle>
                <CardDescription className="text-xs text-text-secondary leading-relaxed">
                  Missing laptops, phones, student ID cards, or property break-ins across hostels and study areas.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Category 2 */}
            <Card className="border-border bg-white hover:border-gold hover:shadow-xs transition-all">
              <CardHeader className="p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-brand">
                  <Shield className="h-5 w-5" />
                </div>
                <CardTitle className="mt-3 text-base font-bold text-brand">Personal Safety</CardTitle>
                <CardDescription className="text-xs text-text-secondary leading-relaxed">
                  Harassment, threats, physical altercations, bullying, or suspicious perimeter activity.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Category 3 */}
            <Card className="border-border bg-white hover:border-gold hover:shadow-xs transition-all">
              <CardHeader className="p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-danger">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <CardTitle className="mt-3 text-base font-bold text-brand">Facility Hazards</CardTitle>
                <CardDescription className="text-xs text-text-secondary leading-relaxed">
                  Exposed high-voltage cables, dark walkway lighting failures, structural hazards, or severe water leaks.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Category 4 */}
            <Card className="border-border bg-white hover:border-gold hover:shadow-xs transition-all">
              <CardHeader className="p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                  <Activity className="h-5 w-5" />
                </div>
                <CardTitle className="mt-3 text-base font-bold text-brand">Medical & Welfare</CardTitle>
                <CardDescription className="text-xs text-text-secondary leading-relaxed">
                  Non-critical health concerns, student welfare assistance, or urgent clinic referrals.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. How Soro Works: Visual Stepper */}
      <section id="how-it-works" className="bg-white py-16 sm:py-20 border-b border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-gold">Simple 3-Step Process</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
              How Soro Works
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-text-secondary sm:text-base">
              Submit your concern in seconds, let the security team review, and follow updates until resolution.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {/* Step 1 */}
            <div className="relative flex flex-col items-center text-center rounded-xl border border-border bg-warm-cream/20 p-6 shadow-2xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-gold font-bold text-base shadow-xs">
                01
              </div>
              <h3 className="mt-4 font-bold text-brand text-base">Submit Your Report</h3>
              <p className="mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                Describe what occurred, choose your campus location, select urgency, and optionally attach photos or report anonymously.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col items-center text-center rounded-xl border border-border bg-warm-cream/20 p-6 shadow-2xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-gold font-bold text-base shadow-xs">
                02
              </div>
              <h3 className="mt-4 font-bold text-brand text-base">Security Review & Dispatch</h3>
              <p className="mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                Authorized campus security personnel review the incident, assess urgency, and coordinate appropriate patrol or response.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col items-center text-center rounded-xl border border-border bg-warm-cream/20 p-6 shadow-2xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-gold font-bold text-base shadow-xs">
                03
              </div>
              <h3 className="mt-4 font-bold text-brand text-base">Transparent Follow-Up</h3>
              <p className="mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                Receive timeline updates directly on your dashboard as official investigation notes and resolution progress are logged.
              </p>
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <Link href="/report/new">
              <Button size="lg" className="bg-brand text-white hover:bg-brand-hover font-semibold px-8 shadow-sm h-12">
                Start a New Report <ArrowRight className="ml-2 h-4 w-4 text-gold" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Clean Emergency Triage & Protocol Notice */}
      <section className="bg-warm-cream/50 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border-2 border-danger/30 bg-red-50/60 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-danger text-white shadow-xs">
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-danger">Active Fire or Immediate Rescue Emergency?</h3>
                  <Badge variant="urgencyCritical" className="text-[10px] uppercase font-bold tracking-wider">
                    Fire Service Only
                  </Badge>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-text-secondary max-w-2xl leading-relaxed">
                  For active fires, toxic smoke, chemical hazards, or structural entrapment, call the <strong>OAU Campus Fire Service</strong> hotline immediately. Soro does not replace real-time dispatchers.
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
              <a
                href="tel:08162214241"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-danger px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-red-800 transition-colors"
              >
                <PhoneCall className="h-4 w-4" /> Call Fire Service (08162214241)
              </a>
              <Link
                href="/emergency"
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-white px-4 py-2 text-xs font-semibold text-brand hover:bg-surface-muted transition-colors text-center"
              >
                View Full Emergency Directory
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
