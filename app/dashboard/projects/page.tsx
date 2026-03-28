"use client";

import { useState } from "react";
import {
  FolderKanban, Plus, GitBranch, Layers, Upload, Clock,
  CheckCircle2, AlertCircle, ArrowUpRight, Users, Star,
  MoreHorizontal, Lock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const PROJECTS = [
  {
    id: "P001",
    name: "Taza Foods Web App",
    client: "Taza Foods Pvt Ltd",
    clientRating: 4.8,
    value: 145000,
    released: 67500,
    milestones: 5,
    done: 2,
    verification: "github",
    status: "active",
    dueDate: "Apr 15, 2026",
    startDate: "Mar 1, 2026",
    desc: "Full-stack e-commerce web application with product catalog, cart, and Razorpay checkout",
    tags: ["React", "Node.js", "Supabase"],
  },
  {
    id: "P002",
    name: "Brand Identity Redesign",
    client: "StartupXYZ",
    clientRating: 4.5,
    value: 55000,
    released: 37000,
    milestones: 4,
    done: 3,
    verification: "figma",
    status: "at-risk",
    dueDate: "Apr 8, 2026",
    startDate: "Feb 20, 2026",
    desc: "Complete brand identity overhaul including logo, color palette, typography, and collateral",
    tags: ["Branding", "Figma", "Print"],
  },
  {
    id: "P003",
    name: "SaaS Dashboard UI",
    client: "FinTrack Inc",
    clientRating: null,
    value: 80000,
    released: 0,
    milestones: 6,
    done: 0,
    verification: "manual",
    status: "new",
    dueDate: "May 1, 2026",
    startDate: "Mar 28, 2026",
    desc: "Analytics dashboard UI for fintech SaaS with charts, tables, and responsive design",
    tags: ["UI/UX", "React", "Recharts"],
  },
  {
    id: "P004",
    name: "Mobile App UI (Dispute)",
    client: "NullApp Startup",
    clientRating: 2.1,
    value: 50000,
    released: 28000,
    milestones: 5,
    done: 2,
    verification: "figma",
    status: "dispute",
    dueDate: "Mar 25, 2026",
    startDate: "Feb 1, 2026",
    desc: "iOS & Android UI design for food delivery app with 30+ screens",
    tags: ["Mobile", "iOS", "Android"],
  },
  {
    id: "P005",
    name: "E-Commerce Backend API",
    client: "ShopKart Pvt Ltd",
    clientRating: 5.0,
    value: 90000,
    released: 90000,
    milestones: 4,
    done: 4,
    verification: "github",
    status: "completed",
    dueDate: "Mar 10, 2026",
    startDate: "Jan 15, 2026",
    desc: "RESTful API with Node.js, product management, orders, and payment integration",
    tags: ["Node.js", "Express", "PostgreSQL"],
  },
];

const STATUS_CONFIG: Record<string, { label: string; class: string; icon: any; dotColor: string }> = {
  active: { label: "Active", class: "badge-success", icon: CheckCircle2, dotColor: "bg-green-400" },
  "at-risk": { label: "At Risk", class: "badge-warning", icon: Clock, dotColor: "bg-yellow-400" },
  new: { label: "New", class: "badge-blue", icon: Lock, dotColor: "bg-blue-400" },
  dispute: { label: "Dispute", class: "badge-danger", icon: AlertCircle, dotColor: "bg-red-400" },
  completed: { label: "Completed", class: "badge-success", icon: CheckCircle2, dotColor: "bg-green-400" },
};

const VER_CONFIG = {
  github: { icon: GitBranch, color: "text-violet-400", label: "GitHub" },
  figma: { icon: Layers, color: "text-pink-400", label: "Figma" },
  manual: { icon: Upload, color: "text-blue-400", label: "Manual" },
};

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");

  const filtered = PROJECTS.filter((p) => {
    if (filter === "all") return true;
    return p.status === filter;
  });

  return (
    <div className="p-6 space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-sm text-muted-foreground mt-0.5">5 projects · ₹4,20,000 total value</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 glow-primary">
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {["all", "active", "at-risk", "new", "dispute", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all ${
              filter === f
                ? "bg-primary text-white"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            {f === "all" ? "All Projects" : f.replace("-", " ")}
          </button>
        ))}
      </div>

      {/* Projects grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((project) => {
          const status = STATUS_CONFIG[project.status];
          const ver = VER_CONFIG[project.verification as keyof typeof VER_CONFIG];
          const progress = project.value > 0 ? (project.released / project.value) * 100 : 0;
          const milestoneProgress = project.milestones > 0 ? (project.done / project.milestones) * 100 : 0;

          return (
            <div key={project.id} className="glass rounded-xl p-5 card-hover flex flex-col">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0 pr-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-muted-foreground font-mono">{project.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${status.class}`}>
                      {status.label}
                    </span>
                  </div>
                  <h3 className="font-semibold text-base">{project.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Users className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{project.client}</span>
                    {project.clientRating && (
                      <div className="flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs text-yellow-400">{project.clientRating}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold num-display">₹{(project.value / 1000).toFixed(0)}K</div>
                  <div className={`flex items-center gap-1 justify-end ${ver.color} text-xs mt-1`}>
                    <ver.icon className="w-3 h-3" />
                    {ver.label}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed flex-1">{project.desc}</p>

              {/* Tags */}
              <div className="flex gap-1.5 flex-wrap mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-secondary px-2 py-0.5 rounded-md text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Progress */}
              <div className="space-y-2.5 mb-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Payment Released</span>
                    <span className="font-medium">
                      ₹{project.released.toLocaleString("en-IN")} / ₹{project.value.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Milestones</span>
                    <span className="font-medium">{project.done}/{project.milestones} done</span>
                  </div>
                  <div className="h-1 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-muted-foreground/40 rounded-full"
                      style={{ width: `${milestoneProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-xs text-muted-foreground">Due {project.dueDate}</span>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground">
                    <MoreHorizontal className="w-3.5 h-3.5" />
                  </Button>
                  <Button size="sm" className="h-7 text-xs bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20">
                    Open <ArrowUpRight className="ml-1 w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
