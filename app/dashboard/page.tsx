"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Shield, TrendingUp, Clock, CheckCircle2, AlertCircle,
  GitBranch, Layers, ArrowUpRight, ArrowDownLeft, Plus,
  Activity, Zap, DollarSign, Users, BarChart3, Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";

const CHART_DATA = [
  { month: "Sep", earned: 45000, escrowed: 80000 },
  { month: "Oct", earned: 62000, escrowed: 95000 },
  { month: "Nov", earned: 38000, escrowed: 55000 },
  { month: "Dec", earned: 90000, escrowed: 120000 },
  { month: "Jan", earned: 75000, escrowed: 145000 },
  { month: "Feb", earned: 110000, escrowed: 165000 },
  { month: "Mar", earned: 67500, escrowed: 145000 },
];

const RECENT_ACTIVITY = [
  {
    icon: GitBranch,
    iconBg: "bg-violet-500/15",
    iconColor: "text-violet-400",
    title: "GitHub milestone auto-verified",
    desc: "Frontend UI Components • 847 lines changed",
    time: "2 min ago",
    amount: "+₹25,000",
    amountColor: "text-green-400",
    status: "released",
  },
  {
    icon: Clock,
    iconBg: "bg-yellow-500/15",
    iconColor: "text-yellow-400",
    title: "Waiting for client approval",
    desc: "API Integration Milestone • 48hr window",
    time: "3 hr ago",
    amount: "₹35,000",
    amountColor: "text-yellow-400",
    status: "pending",
  },
  {
    icon: Layers,
    iconBg: "bg-pink-500/15",
    iconColor: "text-pink-400",
    title: "Figma file updated by designer",
    desc: "Brand Identity Pack • v4.2",
    time: "Yesterday",
    amount: "+₹18,000",
    amountColor: "text-green-400",
    status: "released",
  },
  {
    icon: Users,
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
    title: "New client joined via payment link",
    desc: "TechStart Pvt Ltd • WhatsApp link",
    time: "Yesterday",
    amount: "₹75,000",
    amountColor: "text-blue-400",
    status: "locked",
  },
  {
    icon: AlertCircle,
    iconBg: "bg-red-500/15",
    iconColor: "text-red-400",
    title: "Dispute raised by client",
    desc: "Mobile App Screens • AI evidence analysis",
    time: "2 days ago",
    amount: "₹12,000",
    amountColor: "text-red-400",
    status: "dispute",
  },
];

const ACTIVE_PROJECTS = [
  {
    name: "Taza Foods Web App",
    client: "Taza Foods Pvt Ltd",
    total: 145000,
    released: 67500,
    milestones: 5,
    done: 2,
    verification: "github",
    dueDate: "Apr 15",
    status: "on-track",
  },
  {
    name: "Brand Identity Redesign",
    client: "StartupXYZ",
    total: 55000,
    released: 37000,
    milestones: 4,
    done: 3,
    verification: "figma",
    dueDate: "Apr 8",
    status: "at-risk",
  },
  {
    name: "SaaS Dashboard UI",
    client: "FinTrack Inc",
    total: 80000,
    released: 0,
    milestones: 6,
    done: 0,
    verification: "manual",
    dueDate: "May 1",
    status: "new",
  },
];

const STATUS_CONFIG: Record<string, { label: string; class: string }> = {
  released: { label: "Released", class: "badge-success" },
  pending: { label: "Pending", class: "badge-warning" },
  locked: { label: "Locked", class: "badge-blue" },
  dispute: { label: "Dispute", class: "badge-danger" },
  "on-track": { label: "On Track", class: "badge-success" },
  "at-risk": { label: "At Risk", class: "badge-warning" },
  new: { label: "New", class: "badge-blue" },
};

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1400px]">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Overview</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Saturday, March 28, 2026 • Mumbai, India
          </p>
        </div>
        <Link href="/dashboard/projects">
          <Button className="bg-primary hover:bg-primary/90 glow-primary">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total in Escrow",
            value: "₹1,45,000",
            change: "+12% this month",
            changePos: true,
            icon: Shield,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
          },
          {
            label: "Released this Month",
            value: "₹67,500",
            change: "+34% vs last month",
            changePos: true,
            icon: TrendingUp,
            color: "text-green-400",
            bg: "bg-green-500/10",
          },
          {
            label: "Active Milestones",
            value: "8",
            change: "3 auto-verifiable",
            changePos: true,
            icon: Activity,
            color: "text-violet-400",
            bg: "bg-violet-500/10",
          },
          {
            label: "Trust Score",
            value: "97/100",
            change: "Top 3% nationwide",
            changePos: true,
            icon: Award,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10",
          },
        ].map((kpi) => (
          <div key={kpi.label} className="glass rounded-xl p-5 card-hover">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">{kpi.label}</span>
              <div className={`w-8 h-8 rounded-lg ${kpi.bg} flex items-center justify-center`}>
                <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
              </div>
            </div>
            <div className="text-2xl font-bold num-display mb-1">{kpi.value}</div>
            <div className={`text-xs ${kpi.changePos ? "text-green-400" : "text-red-400"}`}>
              {kpi.change}
            </div>
          </div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart - 2 cols */}
        <div className="lg:col-span-2 glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Earnings vs Escrowed</h3>
              <p className="text-xs text-muted-foreground">Last 7 months</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>Earned</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span>Escrowed</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={CHART_DATA} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="earnedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(230 85% 60%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(230 85% 60%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="escrowedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(250 80% 65%)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="hsl(250 80% 65%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 14%)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(215 20% 55%)" }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: "hsl(215 20% 55%)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${v / 1000}K`}
              />
              <Tooltip
                contentStyle={{
                  background: "hsl(222 47% 6%)",
                  border: "1px solid hsl(217 33% 14%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                formatter={(v: unknown) => [`₹${Number(v).toLocaleString('en-IN')}`, ""]}
              />
              <Area type="monotone" dataKey="escrowed" stroke="hsl(250 80% 65%)" strokeWidth={2} fill="url(#escrowedGrad)" />
              <Area type="monotone" dataKey="earned" stroke="hsl(230 85% 60%)" strokeWidth={2} fill="url(#earnedGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Stats - 1 col */}
        <div className="glass rounded-xl p-5">
          <h3 className="font-semibold mb-4">Quick Stats</h3>
          <div className="space-y-4">
            {[
              { label: "On-time Delivery", value: 92, color: "from-blue-500 to-blue-400" },
              { label: "Completion Rate", value: 98, color: "from-green-500 to-green-400" },
              { label: "Dispute-Free Rate", value: 96, color: "from-violet-500 to-violet-400" },
              { label: "Client Satisfaction", value: 94, color: "from-yellow-500 to-yellow-400" },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">{s.label}</span>
                  <span className="font-medium">{s.value}%</span>
                </div>
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${s.color} rounded-full transition-all`}
                    style={{ width: `${s.value}%` }}
                  />
                </div>
              </div>
            ))}

            <div className="pt-2 border-t border-border space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Total Projects</span>
                <span className="font-medium">34</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Total Earned</span>
                <span className="font-medium gradient-text">₹8.7L</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Disputes Won</span>
                <span className="font-medium text-green-400">2/2</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Projects + Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Active Projects */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Active Projects</h3>
            <Link href="/dashboard/projects">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground h-7">
                View All <ArrowUpRight className="ml-1 w-3 h-3" />
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {ACTIVE_PROJECTS.map((project) => (
              <div key={project.name} className="glass rounded-lg p-4 card-hover cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-medium text-sm">{project.name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{project.client}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {project.verification === "github" && (
                      <GitBranch className="w-3.5 h-3.5 text-violet-400" />
                    )}
                    {project.verification === "figma" && (
                      <Layers className="w-3.5 h-3.5 text-pink-400" />
                    )}
                    <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_CONFIG[project.status].class}`}>
                      {STATUS_CONFIG[project.status].label}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>
                      {project.done}/{project.milestones} milestones
                    </span>
                    <span>
                      ₹{(project.released / 1000).toFixed(0)}K / ₹{(project.total / 1000).toFixed(0)}K
                    </span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      style={{ width: `${(project.released / project.total) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>Due {project.dueDate}</span>
                  <span className="text-primary">
                    {Math.round((project.released / project.total) * 100)}% released
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Recent Activity</h3>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground h-7">
              All Activity <ArrowUpRight className="ml-1 w-3 h-3" />
            </Button>
          </div>
          <div className="space-y-3">
            {RECENT_ACTIVITY.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg ${item.iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <item.icon className={`w-4 h-4 ${item.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-medium leading-tight">{item.title}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{item.desc}</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className={`text-sm font-medium ${item.amountColor}`}>{item.amount}</div>
                      <div className="text-xs text-muted-foreground">{item.time}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="glass rounded-xl p-5 relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh pointer-events-none opacity-50" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="font-semibold">Send a Payment Link via WhatsApp</div>
              <div className="text-sm text-muted-foreground">Client doesn't need to sign up. They pay via UPI directly.</div>
            </div>
          </div>
          <Button className="bg-primary hover:bg-primary/90 glow-primary flex-shrink-0">
            Generate Link
          </Button>
        </div>
      </div>
    </div>
  );
}
