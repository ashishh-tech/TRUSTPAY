"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Shield, Zap, GitBranch, Star, TrendingUp, CheckCircle2,
  ArrowRight, Users, DollarSign, Clock, Lock, ChevronRight,
  Layers, Smartphone, Globe, Award, BarChart3, MessageSquare,
  FileText, AlertTriangle, Menu, X, Sparkles
} from "lucide-react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Trust Score", href: "#trust-score" },
];

const STATS = [
  { value: "₹0", label: "ghosting losses this month", sub: "with escrow protection" },
  { value: "48hr", label: "auto-release window", sub: "dispute resolution" },
  { value: "2%", label: "flat platform fee", sub: "lowest in India" },
  { value: "10K+", label: "freelancers trusted us", sub: "and counting" },
];

const FEATURES = [
  {
    icon: GitBranch,
    title: "GitHub Auto-Verify",
    desc: "Commit a milestone? Payment auto-releases. We check lines changed, file diffs, and PR quality — no manual approval needed.",
    badge: "Developer-first",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: Layers,
    title: "Figma Auto-Verify",
    desc: "Designers get paid automatically when deliverables are updated in Figma. Version history is proof. No more 'I'll pay when I see it'.",
    badge: "Designer-first",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    icon: Smartphone,
    title: "WhatsApp-Native Links",
    desc: "Send a secure payment link on WhatsApp. Client pays via UPI without signing up. Viral growth built into every transaction.",
    badge: "India-first",
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    icon: Shield,
    title: "Smart Escrow Engine",
    desc: "Funds locked in RBI-compliant escrow via Castler API. Milestone-wise release. Neither party can disappear with money.",
    badge: "RBI-Compliant",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Award,
    title: "Portable Trust Score",
    desc: "Your on-time rate, completion rate, and dispute rate form your score. Embed it on your portfolio, LinkedIn, or Upwork profile.",
    badge: "Verified Badge",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    icon: Users,
    title: "Dual Rating System",
    desc: "Freelancers AND clients both get rated. Toxic clients can't hide. Good ones get preferred rates. Accountability for everyone.",
    badge: "Anti-Ghost",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    icon: FileText,
    title: "GST Invoice Auto-Gen",
    desc: "Every milestone release generates a GST-compliant invoice instantly. Tax season sorted. Send to clients automatically.",
    badge: "Tax Ready",
    color: "text-teal-400",
    bg: "bg-teal-500/10",
  },
  {
    icon: AlertTriangle,
    title: "3-Tier Dispute Resolution",
    desc: "AI evidence analysis → Human mediator → Legal arbitration. 48hr auto-release. Git history and Figma versions are irrefutable proof.",
    badge: "Evidence-based",
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create a Project",
    desc: "Define milestones, amounts, deadlines, and verification method (GitHub / Figma / Manual). Invite your client via link or WhatsApp.",
  },
  {
    step: "02",
    title: "Client Locks Funds",
    desc: "Client pays via Razorpay or UPI. Funds go into secure escrow immediately. No signup needed for the client.",
  },
  {
    step: "03",
    title: "Work & Auto-Verify",
    desc: "Push your GitHub commit or update Figma. Our webhook detects it, verifies quality, and queues payment release automatically.",
  },
  {
    step: "04",
    title: "Funds Released Instantly",
    desc: "Payment hits your bank in seconds. GST invoice auto-generated. Trust Score updated. Both sides rated. Repeat.",
  },
];

const PRICING = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    desc: "For solo freelancers just getting started",
    features: [
      "2% flat transaction fee",
      "Manual milestone upload",
      "Basic Trust Score",
      "WhatsApp payment links",
      "3 active projects",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro Freelancer",
    price: "₹499",
    period: "per month",
    desc: "For serious freelancers doing ₹1L+ monthly",
    features: [
      "1.5% transaction fee",
      "GitHub + Figma auto-verify",
      "Verified Trust Badge",
      "Unlimited projects",
      "Priority dispute resolution",
      "GST invoice templates",
      "Portfolio embed widget",
    ],
    cta: "Go Pro",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Business / Agency",
    price: "₹2,999",
    period: "per month",
    desc: "For startups & agencies managing multiple freelancers",
    features: [
      "1% transaction fee",
      "Team dashboard",
      "Multi-freelancer escrow",
      "Bulk payment automation",
      "Dedicated account manager",
      "White-label payment links",
      "API access",
      "Custom contracts",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Product Designer · Pune",
    trust: 97,
    text: "I lost ₹45,000 to a client who ghosted after I submitted the final Figma file. TrustPay's Figma webhook would've auto-released my payment the second I updated the deliverable. Never again.",
    avatar: "PS",
  },
  {
    name: "Rahul Mehta",
    role: "Full-Stack Dev · Bengaluru",
    trust: 99,
    text: "Pushed a commit, got paid in 30 seconds. The GitHub integration is absolute magic. My trust score got me a ₹3L project last month — client specifically said they picked me because of the badge.",
    avatar: "RM",
  },
  {
    name: "Neha Gupta",
    role: "Startup Founder · Delhi",
    trust: 94,
    text: "As a client, I love seeing exactly what's been delivered before funds release. No more awkward 'can you show me the work' conversations. The dual rating keeps everyone accountable.",
    avatar: "NG",
  },
];

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="gradient-mesh w-full h-full" />
        <div className="dots-bg w-full h-full opacity-[0.03]" />
      </div>

      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-strong shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center glow-primary">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">
                TrustPay <span className="gradient-text">India</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-secondary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">Sign In</Button>
              </Link>
              <Link href="/dashboard">
                <Button size="sm" className="bg-primary hover:bg-primary/90 glow-primary">
                  Start Free <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>

            {/* Mobile menu */}
            <button
              className="md:hidden p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileNavOpen && (
          <div className="md:hidden glass-strong border-t border-border">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md"
                  onClick={() => setMobileNavOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                <Link href="/dashboard">
                  <Button variant="outline" size="sm" className="w-full">Sign In</Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="sm" className="w-full bg-primary">Start Free</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="badge-blue mb-6 inline-flex items-center gap-1.5 px-3 py-1">
            <Sparkles className="w-3 h-3" />
            India's First Smart Escrow • GitHub + Figma Native
          </Badge>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-4xl mx-auto leading-[1.1]">
            Stop Getting{" "}
            <span className="gradient-text">Ghosted.</span>
            <br />
            Start Getting{" "}
            <span className="gradient-text-gold">Paid.</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Milestone-based escrow built for Indian freelancers. GitHub & Figma webhooks auto-release your payment the moment you deliver. Razorpay + UPI native. No more chasing clients.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/dashboard">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 glow-primary h-12 px-8 text-base"
              >
                <Shield className="mr-2 w-4 h-4" />
                Start Protecting Your Work
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button
                variant="outline"
                size="lg"
                className="h-12 px-8 text-base border-border hover:border-primary/50"
              >
                See How It Works
                <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground mb-20">
            {[
              { icon: CheckCircle2, text: "RBI-Compliant Escrow", color: "text-green-400" },
              { icon: Lock, text: "Bank-grade Security", color: "text-blue-400" },
              { icon: Zap, text: "Auto-release in 30s", color: "text-yellow-400" },
              { icon: Globe, text: "UPI + Razorpay Native", color: "text-violet-400" },
            ].map(({ icon: Icon, text, color }) => (
              <div key={text} className="flex items-center gap-1.5">
                <Icon className={`w-4 h-4 ${color}`} />
                <span>{text}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-xl p-5 card-hover text-center"
              >
                <div className="text-3xl font-bold gradient-text num-display mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-foreground mb-0.5">{stat.label}</div>
                <div className="text-xs text-muted-foreground">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HERO DASHBOARD PREVIEW */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="glass rounded-2xl p-1 glow-card">
            <div className="glass rounded-xl overflow-hidden">
              {/* Mock browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/50">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="glass text-xs text-muted-foreground px-3 py-1 rounded-full">
                    app.trustpay.in/dashboard
                  </div>
                </div>
              </div>
              {/* Dashboard Preview */}
              <DashboardPreview />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="badge-blue mb-4">Platform Features</Badge>
            <h2 className="text-4xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="gradient-text">Never Get Ghosted Again</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Built specifically for the Indian freelance market. Every feature solves a real pain point from the ₹10K gig to the ₹5L project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="glass rounded-xl p-5 card-hover">
                <div className={`w-10 h-10 rounded-lg ${feature.bg} flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-5 h-5 ${feature.color}`} />
                </div>
                <Badge className="badge-blue text-xs mb-3">{feature.badge}</Badge>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="badge-blue mb-4">How It Works</Badge>
            <h2 className="text-4xl font-bold mb-4">
              From Project to{" "}
              <span className="gradient-text">Payment in 4 Steps</span>
            </h2>
          </div>

          <div className="relative">
            {/* Timeline connector */}
            <div className="absolute left-8 top-12 bottom-12 w-0.5 milestone-line hidden lg:block" />

            <div className="space-y-6">
              {HOW_IT_WORKS.map((step, i) => (
                <div key={step.step} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16 h-16 glass rounded-xl flex flex-col items-center justify-center glow-card relative z-10">
                    <span className="text-xs text-muted-foreground">Step</span>
                    <span className="text-lg font-bold gradient-text">{step.step}</span>
                  </div>
                  <div className="glass rounded-xl p-5 flex-1 card-hover">
                    <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST SCORE */}
      <section id="trust-score" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="badge-blue mb-4">Trust Score System</Badge>
              <h2 className="text-4xl font-bold mb-6">
                Your Reputation,{" "}
                <span className="gradient-text">Algorithmically Proven</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                No fake reviews. No 5-star inflation. Your Trust Score is calculated purely from transaction data — on-time delivery, dispute frequency, and completion rate. Portable. Embeddable. Irrefutable.
              </p>
              <div className="space-y-4">
                {[
                  { label: "On-Time Delivery Rate", value: 92, color: "bg-blue-500" },
                  { label: "Completion Rate", value: 98, color: "bg-green-500" },
                  { label: "Dispute-Free Rate", value: 96, color: "bg-violet-500" },
                  { label: "Client Satisfaction", value: 94, color: "bg-yellow-500" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full`}
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Badge Preview */}
            <div className="flex justify-center">
              <TrustBadgePreview />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="badge-blue mb-4">Real Stories</Badge>
            <h2 className="text-4xl font-bold mb-4">
              Freelancers Who{" "}
              <span className="gradient-text">Trust the System</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="glass rounded-xl p-6 card-hover flex flex-col">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                    {t.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                  <div className="flex items-center gap-1 badge-blue px-2 py-0.5 rounded-full text-xs">
                    <Shield className="w-3 h-3" />
                    {t.trust}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{t.text}"</p>
                <div className="flex mt-4 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="badge-blue mb-4">Pricing</Badge>
            <h2 className="text-4xl font-bold mb-4">
              Simple,{" "}
              <span className="gradient-text">Transparent Pricing</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              No hidden fees. No monthly surprises. 2% flat fee split between freelancer and client.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl p-6 flex flex-col relative ${
                  plan.highlighted
                    ? "bg-primary/10 border border-primary/40 glow-primary"
                    : "glass"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-white border-0 px-3">{plan.badge}</Badge>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                    <span className="text-muted-foreground text-sm">/{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.desc}</p>
                </div>
                <ul className="space-y-2.5 flex-1 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard">
                  <Button
                    className={`w-full ${
                      plan.highlighted
                        ? "bg-primary hover:bg-primary/90"
                        : "variant-outline border-border hover:border-primary/50"
                    }`}
                    variant={plan.highlighted ? "default" : "outline"}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>

          {/* Dispute fee note */}
          <p className="text-center text-sm text-muted-foreground mt-8">
            Dispute mediation: ₹999/case flat •{" "}
            <span className="text-foreground">Free KYC via Digilocker</span>
          </p>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass rounded-2xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 gradient-mesh pointer-events-none" />
            <div className="relative">
              <Shield className="w-12 h-12 text-primary mx-auto mb-6" />
              <h2 className="text-4xl font-bold mb-4">
                Ready to{" "}
                <span className="gradient-text">Trust & Get Paid?</span>
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Join 10,000+ Indian freelancers who never chase payments anymore.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 glow-primary h-12 px-8">
                    <Shield className="mr-2 w-4 h-4" />
                    Get Started Free
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button variant="outline" size="lg" className="h-12 px-8 border-border">
                    View Demo Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                  <Shield className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="font-bold">TrustPay India</span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                India's first milestone-based escrow platform for freelancers.
              </p>
            </div>
            {[
              {
                heading: "Product",
                links: ["Features", "Pricing", "Trust Score", "API Docs"],
              },
              {
                heading: "Company",
                links: ["About", "Blog", "Careers", "Press"],
              },
              {
                heading: "Legal",
                links: ["Privacy", "Terms", "RBI Compliance", "KYC Policy"],
              },
            ].map((col) => (
              <div key={col.heading}>
                <h4 className="font-semibold text-sm mb-3">{col.heading}</h4>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted-foreground">
            <span>© 2024 TrustPay India. All rights reserved.</span>
            <span>RBI-Compliant Escrow via Castler API • Razorpay Powered</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ── INLINE MINI COMPONENTS ── */

function DashboardPreview() {
  return (
    <div className="p-6 bg-background/80 grid grid-cols-3 gap-4 min-h-[320px]">
      {/* Left sidebar */}
      <div className="col-span-1 space-y-2">
        {["Dashboard", "Projects", "Milestones", "Payments", "Trust Score"].map((item, i) => (
          <div
            key={item}
            className={`text-xs px-3 py-2 rounded-lg flex items-center gap-2 ${
              i === 0 ? "badge-blue" : "text-muted-foreground hover:bg-secondary"
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-primary" : "bg-muted-foreground/30"}`} />
            {item}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="col-span-2 space-y-3">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "In Escrow", value: "₹1,45,000", color: "text-blue-400" },
            { label: "Released", value: "₹67,500", color: "text-green-400" },
            { label: "Trust Score", value: "97/100", color: "text-yellow-400" },
          ].map((s) => (
            <div key={s.label} className="glass rounded-lg p-3">
              <div className="text-xs text-muted-foreground mb-1">{s.label}</div>
              <div className={`text-base font-bold ${s.color}`}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Active milestone */}
        <div className="glass rounded-lg p-3 space-y-2">
          <div className="text-xs font-medium text-foreground">Active Milestone</div>
          {[
            { name: "Frontend UI Components", status: "auto-verified", amount: "₹25,000" },
            { name: "API Integration", status: "in progress", amount: "₹35,000" },
          ].map((m) => (
            <div key={m.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${m.status === "auto-verified" ? "bg-green-400" : "bg-yellow-400"}`} />
                <span className="text-xs text-muted-foreground">{m.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs ${m.status === "auto-verified" ? "badge-success" : "badge-warning"} px-1.5 py-0.5 rounded`}>
                  {m.status}
                </span>
                <span className="text-xs font-medium">{m.amount}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TrustBadgePreview() {
  return (
    <div className="relative">
      {/* Glow behind */}
      <div className="absolute inset-0 blur-3xl bg-primary/20 rounded-full" />

      <div className="relative glass rounded-2xl p-8 text-center glow-card w-72">
        <div className="w-28 h-28 mx-auto mb-6 relative">
          {/* SVG Ring */}
          <svg className="trust-ring w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="44" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="url(#trustGrad)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${97 * 2.76} ${276}`}
            />
            <defs>
              <linearGradient id="trustGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="hsl(230 85% 60%)" />
                <stop offset="100%" stopColor="hsl(250 80% 65%)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Shield className="w-5 h-5 text-primary mb-0.5" />
            <span className="text-2xl font-bold gradient-text">97</span>
            <span className="text-xs text-muted-foreground">/100</span>
          </div>
        </div>

        <h3 className="font-bold text-lg mb-0.5">Rahul Mehta</h3>
        <p className="text-sm text-muted-foreground mb-4">Full-Stack Developer</p>

        <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
          {[
            { label: "Projects", val: "34" },
            { label: "On-Time", val: "98%" },
            { label: "Disputes", val: "0" },
          ].map((s) => (
            <div key={s.label} className="bg-secondary rounded-lg p-2">
              <div className="font-bold text-foreground">{s.val}</div>
              <div className="text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1.5 badge-blue rounded-lg py-2 px-3">
          <Shield className="w-3.5 h-3.5" />
          <span className="text-xs font-semibold">TrustPay Verified</span>
        </div>

        <p className="text-xs text-muted-foreground mt-3">Embed on LinkedIn · Portfolio · Upwork</p>
      </div>
    </div>
  );
}
