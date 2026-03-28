"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield, LayoutDashboard, FolderKanban, Milestone,
  CreditCard, Award, Bell, Settings, LogOut, ChevronDown,
  Zap
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: FolderKanban, label: "Projects", href: "/dashboard/projects" },
  { icon: Milestone, label: "Milestones", href: "/dashboard/milestones" },
  { icon: CreditCard, label: "Payments", href: "/dashboard/payments" },
  { icon: Award, label: "Trust Score", href: "/dashboard/trust" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 glass-strong border-r border-border flex flex-col">
        {/* Logo */}
        <div className="p-5 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center glow-primary">
              <Shield className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-sm tracking-tight">
              TrustPay <span className="gradient-text">India</span>
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(({ icon: Icon, label, href }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`sidebar-link flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm ${
                  active
                    ? "active text-primary font-medium"
                    : "text-muted-foreground"
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
                {label === "Projects" && (
                  <Badge className="badge-blue ml-auto text-xs px-1.5 py-0">3</Badge>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Trust Score mini */}
        <div className="p-3 border-t border-border">
          <div className="glass rounded-lg p-3 mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">Your Trust Score</span>
              <Shield className="w-3.5 h-3.5 text-primary" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold gradient-text">97</span>
              <span className="text-xs text-muted-foreground">/100</span>
              <span className="ml-auto badge-success text-xs px-1.5 py-0.5 rounded">↑ Top 3%</span>
            </div>
            <div className="h-1 bg-secondary rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full w-[97%]" />
            </div>
          </div>

          {/* User */}
          <div className="flex items-center gap-2.5">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">RM</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate">Rahul Mehta</div>
              <div className="text-xs text-muted-foreground truncate">Pro Freelancer</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-14 glass-strong border-b border-border flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-ring" />
            <span className="text-xs text-muted-foreground">All systems operational</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
              <Bell className="w-4 h-4 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
            <Link href="/dashboard/payments">
              <div className="flex items-center gap-1.5 badge-blue px-3 py-1.5 rounded-lg cursor-pointer hover:bg-primary/20 transition-colors">
                <Zap className="w-3.5 h-3.5" />
                <span className="text-xs font-medium">₹1,45,000 in Escrow</span>
              </div>
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
