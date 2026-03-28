"use client";

import { useState } from "react";
import {
  GitBranch, Layers, CheckCircle2, Clock, AlertCircle,
  Plus, Upload, ChevronRight, Zap, Lock, FileText, RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MILESTONES = [
  {
    id: "M001",
    project: "Taza Foods Web App",
    client: "Taza Foods Pvt Ltd",
    title: "Frontend UI Components",
    amount: 25000,
    verification: "github",
    status: "released",
    deadline: "Mar 25, 2026",
    completedOn: "Mar 24, 2026",
    commitUrl: "github.com/rahul/taza-foods/commit/a7f3c2",
    linesChanged: 847,
    filesChanged: 12,
    desc: "Build all reusable React components including Header, Footer, Product Cards, and Cart UI",
  },
  {
    id: "M002",
    project: "Taza Foods Web App",
    client: "Taza Foods Pvt Ltd",
    title: "API Integration & State Management",
    amount: 35000,
    verification: "github",
    status: "pending",
    deadline: "Apr 5, 2026",
    desc: "Integrate Supabase backend APIs, implement Redux store, and connect all data flows",
  },
  {
    id: "M003",
    project: "Brand Identity Redesign",
    client: "StartupXYZ",
    title: "Logo & Brand Guidelines",
    amount: 18000,
    verification: "figma",
    status: "released",
    deadline: "Mar 20, 2026",
    completedOn: "Mar 19, 2026",
    figmaUrl: "figma.com/file/startup-xyz-brand-v4.2",
    desc: "Deliver final logo suite, color palette, typography guide, and brand usage rules",
  },
  {
    id: "M004",
    project: "Brand Identity Redesign",
    client: "StartupXYZ",
    title: "Marketing Collateral (Business Cards, Deck)",
    amount: 19000,
    verification: "figma",
    status: "in-progress",
    deadline: "Apr 8, 2026",
    desc: "Business cards, letterhead, and 20-slide pitch deck template in brand identity",
  },
  {
    id: "M005",
    project: "SaaS Dashboard UI",
    client: "FinTrack Inc",
    title: "Wireframes & Low-Fi Prototype",
    amount: 15000,
    verification: "manual",
    status: "locked",
    deadline: "Apr 15, 2026",
    desc: "Complete wireframes for all 8 dashboard screens + interactive prototype",
  },
  {
    id: "M006",
    project: "Mobile App UI (Disputed)",
    client: "NullApp Startup",
    title: "Onboarding Flow Screens",
    amount: 12000,
    verification: "figma",
    status: "dispute",
    deadline: "Mar 15, 2026",
    desc: "5 screens of onboarding UI with animations spec",
  },
];

const VERIFICATION_CONFIG = {
  github: { icon: GitBranch, color: "text-violet-400", bg: "bg-violet-500/10", label: "GitHub" },
  figma: { icon: Layers, color: "text-pink-400", bg: "bg-pink-500/10", label: "Figma" },
  manual: { icon: Upload, color: "text-blue-400", bg: "bg-blue-500/10", label: "Manual Upload" },
};

const STATUS_CONFIG: Record<string, { label: string; class: string; icon: any }> = {
  released: { label: "Released", class: "badge-success", icon: CheckCircle2 },
  pending: { label: "Pending Approval", class: "badge-warning", icon: Clock },
  "in-progress": { label: "In Progress", class: "badge-blue", icon: RefreshCw },
  locked: { label: "Funds Locked", class: "badge-blue", icon: Lock },
  dispute: { label: "Dispute", class: "badge-danger", icon: AlertCircle },
};

export default function MilestonesPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = MILESTONES.filter((m) => {
    if (activeTab === "all") return true;
    return m.status === activeTab;
  });

  return (
    <div className="p-6 space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Milestones</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage deliverables, track progress, trigger auto-payments
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 glow-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Milestone
        </Button>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Milestones", value: "15", color: "text-foreground" },
          { label: "Completed", value: "8", color: "text-green-400" },
          { label: "In Escrow", value: "₹97,000", color: "text-blue-400" },
          { label: "Disputes", value: "1", color: "text-red-400" },
        ].map((s) => (
          <div key={s.label} className="glass rounded-xl p-4 text-center">
            <div className={`text-2xl font-bold ${s.color} mb-1`}>{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs filter */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-secondary border border-border">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="released">Released</TabsTrigger>
          <TabsTrigger value="dispute">Dispute</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-3">
            {filtered.map((m) => {
              const ver = VERIFICATION_CONFIG[m.verification as keyof typeof VERIFICATION_CONFIG];
              const status = STATUS_CONFIG[m.status];
              const StatusIcon = status.icon;
              const VerIcon = ver.icon;

              return (
                <div key={m.id} className="glass rounded-xl p-5 card-hover">
                  <div className="flex items-start gap-4">
                    {/* Verification Icon */}
                    <div className={`w-10 h-10 rounded-xl ${ver.bg} flex items-center justify-center flex-shrink-0`}>
                      <VerIcon className={`w-5 h-5 ${ver.color}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground font-mono">{m.id}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">{m.project}</span>
                          </div>
                          <h3 className="font-semibold mt-0.5">{m.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">{m.desc}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-xl font-bold num-display">
                            ₹{m.amount.toLocaleString("en-IN")}
                          </div>
                          <span className={`text-xs px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${status.class}`}>
                            <StatusIcon className="w-3 h-3" />
                            {status.label}
                          </span>
                        </div>
                      </div>

                      {/* Meta row */}
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Client: <strong className="text-foreground">{m.client}</strong></span>
                        <span>Due: <strong className="text-foreground">{m.deadline}</strong></span>
                        {m.completedOn && (
                          <span>Completed: <strong className="text-green-400">{m.completedOn}</strong></span>
                        )}
                        <span className={`flex items-center gap-1 ${ver.color}`}>
                          <VerIcon className="w-3 h-3" />
                          {ver.label} Verified
                        </span>
                      </div>

                      {/* GitHub details */}
                      {m.status === "released" && m.verification === "github" && (
                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex items-center gap-1.5 badge-blue text-xs px-2 py-1 rounded-lg">
                            <GitBranch className="w-3 h-3" />
                            {m.commitUrl}
                          </div>
                          <div className="text-xs text-green-400">+{m.linesChanged} lines</div>
                          <div className="text-xs text-muted-foreground">{m.filesChanged} files changed</div>
                        </div>
                      )}

                      {/* Figma details */}
                      {m.status === "released" && m.verification === "figma" && (
                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex items-center gap-1.5 badge-blue text-xs px-2 py-1 rounded-lg">
                            <Layers className="w-3 h-3" />
                            {m.figmaUrl}
                          </div>
                          <div className="text-xs text-pink-400">v4.2 auto-verified</div>
                        </div>
                      )}

                      {/* Dispute banner */}
                      {m.status === "dispute" && (
                        <div className="mt-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                          <div className="flex items-center gap-2 text-sm text-red-400">
                            <AlertCircle className="w-4 h-4" />
                            <span>Dispute active · AI evidence analysis in progress · 24hr remaining</span>
                          </div>
                        </div>
                      )}

                      {/* Pending action */}
                      {m.status === "pending" && (
                        <div className="mt-3 flex items-center gap-3">
                          <div className="h-1.5 bg-secondary rounded-full overflow-hidden flex-1 max-w-32">
                            <div className="h-full w-1/4 bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-full shimmer" />
                          </div>
                          <span className="text-xs text-yellow-400">Auto-releases in 36hr if no response</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
