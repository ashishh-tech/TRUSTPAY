"use client";

import {
  Shield, TrendingUp, Star, CheckCircle2, Award,
  Copy, ExternalLink, Share2, GitBranch, Layers,
  Clock, AlertTriangle, ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, Tooltip
} from "recharts";

const RADAR_DATA = [
  { metric: "On-Time", value: 92 },
  { metric: "Completion", value: 98 },
  { metric: "Dispute-Free", value: 96 },
  { metric: "Responsiveness", value: 88 },
  { metric: "Quality", value: 94 },
  { metric: "Communication", value: 91 },
];

const BADGES = [
  { label: "Top 3% Freelancer", icon: Award, color: "text-yellow-400", bg: "bg-yellow-500/10", earned: true },
  { label: "Zero Dispute Streak", icon: Shield, color: "text-green-400", bg: "bg-green-500/10", earned: true },
  { label: "GitHub Pro Verifier", icon: GitBranch, color: "text-violet-400", bg: "bg-violet-500/10", earned: true },
  { label: "Figma Verified", icon: Layers, color: "text-pink-400", bg: "bg-pink-500/10", earned: true },
  { label: "100 Milestones Club", icon: Star, color: "text-blue-400", bg: "bg-blue-500/10", earned: false },
  { label: "₹10L Earned Club", icon: TrendingUp, color: "text-orange-400", bg: "bg-orange-500/10", earned: false },
];

const HISTORY = [
  { date: "Mar 2026", score: 97, change: "+2", positive: true, event: "3 milestones on time" },
  { date: "Feb 2026", score: 95, change: "+1", positive: true, event: "Dispute won via AI" },
  { date: "Jan 2026", score: 94, change: "+3", positive: true, event: "5-star client rating" },
  { date: "Dec 2025", score: 91, change: "-2", positive: false, event: "1 late milestone" },
  { date: "Nov 2025", score: 93, change: "+4", positive: true, event: "New project completed" },
  { date: "Oct 2025", score: 89, change: "+5", positive: true, event: "First GitHub auto-verify" },
];

export default function TrustScorePage() {
  return (
    <div className="p-6 space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Trust Score</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Your verified reputation across all TrustPay transactions
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-border text-sm">
            <Copy className="w-4 h-4 mr-2" />
            Copy Embed Code
          </Button>
          <Button className="bg-primary hover:bg-primary/90 glow-primary text-sm">
            <Share2 className="w-4 h-4 mr-2" />
            Share Badge
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Trust Score Visual */}
        <div className="lg:col-span-1">
          <div className="glass rounded-xl p-6 text-center space-y-4">
            {/* Ring */}
            <div className="relative w-40 h-40 mx-auto">
              <svg className="trust-ring w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke="url(#trustGrad2)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${97 * 2.638} ${263.8}`}
                />
                <defs>
                  <linearGradient id="trustGrad2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="hsl(230 85% 60%)" />
                    <stop offset="100%" stopColor="hsl(250 80% 65%)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Shield className="w-6 h-6 text-primary mb-0.5" />
                <span className="text-4xl font-bold gradient-text">97</span>
                <span className="text-sm text-muted-foreground">/100</span>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold">Rahul Mehta</h2>
              <p className="text-sm text-muted-foreground">Full-Stack Developer · Mumbai</p>
              <Badge className="badge-blue mt-2 inline-flex items-center gap-1">
                <Award className="w-3 h-3" />
                Top 3% on TrustPay India
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { label: "Projects", value: "34" },
                { label: "On-Time", value: "98%" },
                { label: "Disputes", value: "0" },
              ].map((s) => (
                <div key={s.label} className="bg-secondary rounded-lg p-2">
                  <div className="font-bold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="bg-secondary rounded-lg p-3 text-xs text-muted-foreground">
              <div className="font-medium text-foreground mb-1">Embed on your portfolio</div>
              <div className="font-mono bg-background rounded p-2 text-left break-all">
                {'<script src="trustpay.in/badge/rm-9821.js" />'}
              </div>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="flex-1 text-xs border-border">
                <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                LinkedIn
              </Button>
              <Button size="sm" variant="outline" className="flex-1 text-xs border-border">
                <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                Upwork
              </Button>
            </div>
          </div>
        </div>

        {/* Middle: Radar + Breakdown */}
        <div className="lg:col-span-2 space-y-4">
          {/* Radar */}
          <div className="glass rounded-xl p-5">
            <h3 className="font-semibold mb-4">Performance Radar</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="hsl(217 33% 14%)" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: "hsl(215 20% 55%)" }} />
                <Radar
                  dataKey="value"
                  stroke="hsl(230 85% 60%)"
                  fill="hsl(230 85% 60%)"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(222 47% 6%)",
                    border: "1px solid hsl(217 33% 14%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Score breakdown */}
          <div className="glass rounded-xl p-5">
            <h3 className="font-semibold mb-4">Score Breakdown</h3>
            <div className="space-y-3">
              {[
                { metric: "On-Time Delivery Rate", value: 92, weight: "35%", color: "bg-blue-500", tooltip: "Projects delivered before deadline" },
                { metric: "Completion Rate", value: 98, weight: "30%", color: "bg-green-500", tooltip: "Milestones completed vs abandoned" },
                { metric: "Dispute-Free Record", value: 96, weight: "25%", color: "bg-violet-500", tooltip: "Lower disputes = higher score" },
                { metric: "Client Rating Average", value: 94, weight: "10%", color: "bg-yellow-500", tooltip: "Avg rating from all clients" },
              ].map((item) => (
                <div key={item.metric}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{item.metric}</span>
                      <span className="text-xs badge-blue px-1.5 py-0.5 rounded">{item.weight} weight</span>
                    </div>
                    <span className="font-bold">{item.value}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{item.tooltip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="glass rounded-xl p-5">
        <h3 className="font-semibold mb-4">Earned Badges</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {BADGES.map((badge) => (
            <div
              key={badge.label}
              className={`rounded-xl p-4 text-center flex flex-col items-center gap-2 transition-all ${
                badge.earned
                  ? `${badge.bg} border border-current border-opacity-20 card-hover`
                  : "bg-secondary/30 opacity-40 grayscale"
              }`}
            >
              <div className={`w-8 h-8 rounded-lg ${badge.bg} flex items-center justify-center`}>
                <badge.icon className={`w-4 h-4 ${badge.color}`} />
              </div>
              <span className="text-xs font-medium text-center leading-tight">{badge.label}</span>
              {!badge.earned && (
                <span className="text-xs text-muted-foreground">Locked</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Score History */}
      <div className="glass rounded-xl p-5">
        <h3 className="font-semibold mb-4">Score History</h3>
        <div className="space-y-2">
          {HISTORY.map((h) => (
            <div key={h.date} className="flex items-center gap-4 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors">
              <div className="w-20 text-xs text-muted-foreground">{h.date}</div>
              <div className="flex-1">
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                    style={{ width: `${h.score}%` }}
                  />
                </div>
              </div>
              <div className="w-12 text-right font-bold text-sm">{h.score}</div>
              <div className={`w-10 text-xs font-medium ${h.positive ? "text-green-400" : "text-red-400"}`}>
                {h.change}
              </div>
              <div className="text-xs text-muted-foreground max-w-48 truncate">{h.event}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
