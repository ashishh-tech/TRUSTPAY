"use client";

import { useState } from "react";
import {
  ArrowDownLeft, ArrowUpRight, Lock, CheckCircle2,
  Clock, AlertCircle, Copy, Share2, QrCode,
  Smartphone, Shield, FileText, Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TRANSACTIONS = [
  {
    id: "TXN-9821",
    type: "received",
    title: "Milestone: Frontend UI Components",
    project: "Taza Foods Web App",
    amount: 25000,
    fee: 250,
    net: 24750,
    status: "success",
    method: "Escrow → UPI",
    date: "Mar 24, 2026",
    time: "11:42 AM",
    via: "GitHub auto-verify",
  },
  {
    id: "TXN-9754",
    type: "received",
    title: "Milestone: Logo & Brand Guidelines",
    project: "Brand Identity Redesign",
    amount: 18000,
    fee: 180,
    net: 17820,
    status: "success",
    method: "Escrow → Bank Transfer",
    date: "Mar 19, 2026",
    time: "3:15 PM",
    via: "Figma auto-verify",
  },
  {
    id: "TXN-9643",
    type: "locked",
    title: "Client Locked Funds",
    project: "Taza Foods Web App",
    amount: 35000,
    status: "escrow",
    method: "Razorpay",
    date: "Mar 10, 2026",
    time: "9:00 AM",
    via: "Direct payment",
  },
  {
    id: "TXN-9512",
    type: "locked",
    title: "Client Locked Funds",
    project: "SaaS Dashboard UI",
    amount: 80000,
    status: "escrow",
    method: "UPI",
    date: "Mar 5, 2026",
    time: "2:30 PM",
    via: "WhatsApp link",
  },
  {
    id: "TXN-9340",
    type: "disputed",
    title: "Milestone: Onboarding Screens",
    project: "Mobile App UI",
    amount: 12000,
    status: "dispute",
    method: "Escrow Hold",
    date: "Mar 1, 2026",
    time: "5:00 PM",
    via: "Figma verify failed",
  },
];

const STATUS_CONFIG: Record<string, { label: string; class: string; icon: any }> = {
  success: { label: "Released", class: "badge-success", icon: CheckCircle2 },
  escrow: { label: "In Escrow", class: "badge-blue", icon: Lock },
  dispute: { label: "Dispute Hold", class: "badge-danger", icon: AlertCircle },
  pending: { label: "Pending", class: "badge-warning", icon: Clock },
};

export default function PaymentsPage() {
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopy = () => {
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <div className="p-6 space-y-6 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Payments</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Escrow transactions, payment links, and GST invoices
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 glow-primary">
          <Share2 className="w-4 h-4 mr-2" />
          New Payment Link
        </Button>
      </div>

      {/* Balance cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "In Escrow", value: "₹1,45,000", sub: "Locked & Protected", color: "text-blue-400", bg: "bg-blue-500/10" },
          { label: "Released This Month", value: "₹67,500", sub: "Net after 1% fee", color: "text-green-400", bg: "bg-green-500/10" },
          { label: "Total Lifetime", value: "₹8,72,500", sub: "Across 34 projects", color: "gradient-text", bg: "bg-primary/10" },
        ].map((b) => (
          <div key={b.label} className="glass rounded-xl p-5">
            <div className="text-sm text-muted-foreground mb-2">{b.label}</div>
            <div className={`text-3xl font-bold num-display mb-1 ${b.color}`}>{b.value}</div>
            <div className="text-xs text-muted-foreground">{b.sub}</div>
          </div>
        ))}
      </div>

      {/* WhatsApp Payment Link Generator */}
      <div className="glass rounded-xl p-5 relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh pointer-events-none opacity-30" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-4">
            <Smartphone className="w-5 h-5 text-green-400" />
            <h3 className="font-semibold">WhatsApp Payment Link</h3>
            <Badge className="badge-blue text-xs">India-first</Badge>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  className="flex-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Project name..."
                  defaultValue="API Integration Phase 2"
                />
                <input
                  className="w-32 bg-secondary border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="₹ Amount"
                  defaultValue="35000"
                />
              </div>
              <div className="flex items-center gap-2 bg-secondary rounded-lg p-3 border border-border">
                <span className="text-xs font-mono text-muted-foreground flex-1 truncate">
                  trustpay.in/pay/rm-9821-api-p2-35k
                </span>
                <button
                  onClick={handleCopy}
                  className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 flex-shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {linkCopied ? "Copied!" : "Copy"}
                </button>
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="bg-green-600 hover:bg-green-700 flex-1 text-xs">
                  <Smartphone className="w-3.5 h-3.5 mr-1.5" />
                  Share on WhatsApp
                </Button>
                <Button size="sm" variant="outline" className="text-xs border-border">
                  <QrCode className="w-3.5 h-3.5 mr-1.5" />
                  QR Code
                </Button>
              </div>
            </div>
            <div className="text-sm text-muted-foreground space-y-2">
              <div className="flex items-center gap-2 text-foreground text-xs font-medium mb-3">
                <Shield className="w-4 h-4 text-primary" />
                Client experience (no signup needed):
              </div>
              {[
                "Clicks link in WhatsApp →",
                "Sees project & milestone details →",
                "Pays via UPI / Card / NetBanking →",
                "Funds go to secure escrow →",
                "You get notified instantly",
              ].map((step) => (
                <div key={step} className="flex items-center gap-2 text-xs">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Transaction history */}
      <div className="glass rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Transaction History</h3>
          <Button variant="ghost" size="sm" className="text-xs text-muted-foreground h-7">
            <Filter className="w-3 h-3 mr-1.5" />
            Filter
          </Button>
        </div>

        <div className="space-y-2">
          {TRANSACTIONS.map((txn) => {
            const status = STATUS_CONFIG[txn.status];
            const StatusIcon = status.icon;

            return (
              <div key={txn.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer group">
                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    txn.type === "received" ? "bg-green-500/10" : txn.type === "locked" ? "bg-blue-500/10" : "bg-red-500/10"
                  }`}
                >
                  {txn.type === "received" ? (
                    <ArrowDownLeft className="w-5 h-5 text-green-400" />
                  ) : txn.type === "locked" ? (
                    <Lock className="w-5 h-5 text-blue-400" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-400" />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{txn.title}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full inline-flex items-center gap-1 ${status.class}`}>
                      <StatusIcon className="w-2.5 h-2.5" />
                      {status.label}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {txn.project} • {txn.via} • {txn.method}
                  </div>
                </div>

                {/* Amount */}
                <div className="text-right">
                  <div
                    className={`font-bold num-display text-sm ${
                      txn.type === "received" ? "text-green-400" : txn.type === "locked" ? "text-blue-400" : "text-red-400"
                    }`}
                  >
                    {txn.type === "received" ? "+" : ""}₹{txn.amount.toLocaleString("en-IN")}
                  </div>
                  <div className="text-xs text-muted-foreground">{txn.date} · {txn.time}</div>
                </div>

                {/* GST Invoice */}
                {txn.type === "received" && (
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                    <FileText className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* GST Note */}
      <div className="flex items-center gap-3 text-xs text-muted-foreground px-1">
        <FileText className="w-4 h-4 flex-shrink-0" />
        GST invoices are auto-generated on every milestone release and available for download.
        <span className="text-primary">Your GSTIN: 27AABCT1234C1Z5</span>
      </div>
    </div>
  );
}
