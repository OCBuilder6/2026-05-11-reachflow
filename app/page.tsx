"use client";

import { useState } from "react";

const features = [
  {
    icon: "⚡",
    title: "Research in seconds",
    description:
      "Stop spending an hour on LinkedIn. ReachFlow synthesizes role context, company signals, and pain points instantly.",
  },
  {
    icon: "🎯",
    title: "Hyper-personalized",
    description:
      "Every email is crafted for your specific prospect — not a mail-merge with a first name dropped in.",
  },
  {
    icon: "🎭",
    title: "Multiple tone variants",
    description:
      "Choose from casual, professional, bold, or formal tones to match your brand and the prospect's style.",
  },
  {
    icon: "✉️",
    title: "Subject lines that open",
    description:
      "AI-generated subject lines optimized for open rates — specific, curiosity-driven, not clickbait.",
  },
  {
    icon: "🔗",
    title: "CRM-ready output",
    description:
      "One click to copy. Pro and Team plans integrate directly with HubSpot, Salesforce, and Outreach.",
  },
  {
    icon: "📊",
    title: "Reply analytics",
    description:
      "Track which templates, tones, and hooks get replies. Learn what works and double down.",
  },
];

const steps = [
  {
    number: "01",
    title: "Enter prospect details",
    description:
      "Drop in the company name, the prospect's role, and a quick description of what you're selling.",
  },
  {
    number: "02",
    title: "AI researches & writes",
    description:
      "ReachFlow combines role-based pain points, company context, and your value prop into a tailored email.",
  },
  {
    number: "03",
    title: "Review, refine, send",
    description:
      "Get your email in seconds. Edit if needed, then send directly or copy into your sequencer.",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "For individuals testing the waters.",
    features: [
      "20 emails/month",
      "1 tone variant",
      "Copy to clipboard",
      "Email support",
    ],
    cta: "Get started free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/seat/mo",
    description: "For SDRs and AEs serious about outbound.",
    features: [
      "Unlimited emails",
      "5 tone variants",
      "Reply analytics",
      "Chrome extension",
      "Priority support",
    ],
    cta: "Start Pro trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$199",
    period: "/mo",
    description: "For sales teams that move fast.",
    features: [
      "Up to 10 seats",
      "CRM integrations",
      "Team templates",
      "Shared analytics",
      "Slack notifications",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For revenue orgs at scale.",
    features: [
      "Unlimited seats",
      "Salesforce/HubSpot sync",
      "SSO & SCIM",
      "Dedicated CSM",
      "SLA guarantee",
    ],
    cta: "Contact us",
    highlighted: false,
  },
];

export default function Home() {
  const [companyName, setCompanyName] = useState("");
  const [prospectRole, setProspectRole] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [tone, setTone] = useState("professional");
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!companyName || !prospectRole || !productDescription) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setIsLoading(true);
    setGeneratedEmail("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyName, prospectRole, productDescription, tone }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setGeneratedEmail(data.email);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">R</span>
            </div>
            <span className="font-semibold text-lg text-slate-900">ReachFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-500">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden md:block text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">
              Log in
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Get started free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            AI-powered cold email personalization
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
            Write cold emails that
            <br />
            <span className="text-blue-600">actually convert</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop spending an hour per prospect. ReachFlow generates hyper-personalized outbound emails in seconds — researched, written, and ready to send.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#generator"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg w-full sm:w-auto text-center"
            >
              Try it free — no signup
            </a>
            <button className="text-slate-600 hover:text-slate-900 font-medium px-8 py-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors text-lg w-full sm:w-auto">
              See demo →
            </button>
          </div>
          <p className="text-sm text-slate-400 mt-6">
            20 free emails/month. No credit card required.
          </p>
        </div>

        {/* Hero social proof */}
        <div className="max-w-3xl mx-auto mt-16 grid grid-cols-3 gap-8 text-center border-t border-slate-100 pt-12">
          <div>
            <div className="text-3xl font-bold text-slate-900">10x</div>
            <div className="text-sm text-slate-500 mt-1">faster than manual research</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">3.2x</div>
            <div className="text-sm text-slate-500 mt-1">higher reply rates</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">4,200+</div>
            <div className="text-sm text-slate-500 mt-1">SDRs and AEs using ReachFlow</div>
          </div>
        </div>
      </section>

      {/* Generator */}
      <section id="generator" className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Generate your email now
            </h2>
            <p className="text-lg text-slate-500">
              Fill in three fields. Get a polished cold email in under 10 seconds.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Target company
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Acme Corp, Stripe, Notion"
                  className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Prospect&apos;s job title
                </label>
                <input
                  type="text"
                  value={prospectRole}
                  onChange={(e) => setProspectRole(e.target.value)}
                  placeholder="e.g. VP of Sales, Head of Growth"
                  className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Your product / value proposition
              </label>
              <textarea
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                placeholder="e.g. We help B2B sales teams automate lead enrichment and reduce research time by 80%..."
                rows={3}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Email tone
              </label>
              <div className="flex flex-wrap gap-3">
                {["professional", "casual", "bold", "formal"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                      tone === t
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-4 rounded-xl transition-colors text-lg flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Generating your email…
                </>
              ) : (
                "Generate personalized email →"
              )}
            </button>

            {generatedEmail && (
              <div className="mt-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-slate-700">Your personalized email</h3>
                  <button
                    onClick={handleCopy}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
                  >
                    {copied ? "✓ Copied!" : "Copy to clipboard"}
                  </button>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                  <pre className="text-sm text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                    {generatedEmail}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Everything you need to win outbound
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Built specifically for sales teams who need pipeline, not just activity metrics.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              From blank page to sent email in 30 seconds
            </h2>
            <p className="text-lg text-slate-500">
              No more staring at a blank compose window.
            </p>
          </div>

          <div className="space-y-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-6 bg-white rounded-2xl p-8 border border-slate-200"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-lg">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-xl mb-2">{step.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Simple, predictable pricing
            </h2>
            <p className="text-lg text-slate-500">
              Start free. Scale as your team grows.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricing.map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 border transition-all ${
                  plan.highlighted
                    ? "bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-200 scale-105"
                    : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm"
                }`}
              >
                <div className={`text-sm font-semibold mb-2 ${plan.highlighted ? "text-blue-200" : "text-blue-600"}`}>
                  {plan.name}
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className={`text-sm ${plan.highlighted ? "text-blue-200" : "text-slate-500"}`}>{plan.period}</span>
                </div>
                <p className={`text-sm mb-6 ${plan.highlighted ? "text-blue-100" : "text-slate-500"}`}>
                  {plan.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className={`flex items-center gap-2 text-sm ${plan.highlighted ? "text-white" : "text-slate-700"}`}>
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${plan.highlighted ? "bg-blue-500 text-white" : "bg-blue-100 text-blue-600"}`}>
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
                    plan.highlighted
                      ? "bg-white text-blue-600 hover:bg-blue-50"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-blue-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Your next meeting is one email away
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Join thousands of SDRs, AEs, and founders who are booking more meetings with less effort.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#generator"
              className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4 rounded-xl transition-colors text-lg w-full sm:w-auto text-center"
            >
              Start writing for free
            </a>
            <button className="text-white border border-blue-400 hover:bg-blue-500 font-medium px-8 py-4 rounded-xl transition-colors text-lg w-full sm:w-auto">
              Book a demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">R</span>
            </div>
            <span className="text-white font-semibold">ReachFlow</span>
          </div>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Blog</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-sm text-slate-500">© 2026 ReachFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
