"use client";

import { useState } from "react";
import { PERSONAL_DATA, ProjectLink, Project } from "@/lib/data";
import { Reveal } from "./Reveal";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  ArrowUpRight,
  Package,
  ExternalLink,
  Terminal,
  Copy,
  Check,
  Cpu,
  Activity,
  Database,
  Receipt,
  Sparkles,
  BookOpen,
  Play,
  Pause,
  Layers,
  Smartphone,
  ShieldCheck,
  Search,
  X,
  Volume2,
  RefreshCw,
  Zap,
  Droplets,
  Lock,
  Server,
  Trophy,
  Github,
  FileText,
} from "lucide-react";

interface ProjectsSectionProps {
  onCopyText?: (text: string, label: string) => void;
}

export function ProjectsSection({ onCopyText }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "apps" | "sdk">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);

  // Interactive Mockup Playground States
  const [truvideoPing, setTruvideoPing] = useState<"idle" | "pinging" | "done">("idle");
  const [kickscoreLive, setKickscoreLive] = useState(false);
  const [visualibleMode, setVisualibleMode] = useState<"reader" | "ai">("reader");
  const [veelsPlaying, setVeelsPlaying] = useState(false);
  const [savekitWriting, setSavekitWriting] = useState(false);
  const [invoicelyTaxType, setInvoicelyTaxType] = useState<"gst" | "vat">("gst");
  const [jalproofTab, setJalproofTab] = useState<"vault" | "receipt">("vault");
  const [resumebloomExported, setResumebloomExported] = useState(false);
  const [voxsubMode, setVoxsubMode] = useState<"hinglish" | "hindi" | "dual">("hinglish");

  const filteredProjects = PERSONAL_DATA.featuredProjects.filter((p) => {
    const matchesFilter = activeFilter === "all" || p.type === activeFilter;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.subtitle.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.tags.some((t) => t.toLowerCase().includes(query));
    return matchesFilter && matchesSearch;
  });

  const filteredIndependentProjects = PERSONAL_DATA.independentProjects.filter((p) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      p.title.toLowerCase().includes(query) ||
      p.subtitle.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.tags.some((t) => t.toLowerCase().includes(query))
    );
  });

  const handleCopyCommand = (command: string, pkgId: string) => {
    navigator.clipboard.writeText(command);
    setCopiedPkg(pkgId);
    if (onCopyText) {
      onCopyText(command, "Command copied to clipboard!");
    }
    setTimeout(() => {
      setCopiedPkg(null);
    }, 2000);
  };

  const renderLinkIcon = (type: ProjectLink["type"]) => {
    switch (type) {
      case "play-store":
        return (
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 512 512"
            className="h-3.5 w-3.5"
          >
            <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
          </svg>
        );
      case "app-store":
        return (
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 384 512"
            className="h-3.5 w-3.5"
          >
            <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
          </svg>
        );
      case "web":
        return <Globe className="h-3.5 w-3.5" />;
      case "npm":
        return <Package className="h-3.5 w-3.5" />;
      case "github":
        return <Github className="h-3.5 w-3.5" />;
      default:
        return <ExternalLink className="h-3.5 w-3.5" />;
    }
  };

  const renderProjectVisualMockup = (project: Project) => {
    if (project.id === "truvideo") {
      const handleTestBridge = () => {
        if (truvideoPing !== "idle") return;
        setTruvideoPing("pinging");
        setTimeout(() => {
          setTruvideoPing("done");
          setTimeout(() => setTruvideoPing("idle"), 2500);
        }, 500);
      };

      return (
        <div className="rounded-xl border-2 border-ink bg-clay-sky/40 p-3 shadow-clay font-mono text-[11px]">
          <div className="flex items-center justify-between border-b border-ink/15 pb-2">
            <span className="flex items-center gap-1.5 font-bold text-ink">
              <Cpu className="h-3.5 w-3.5 text-indigo" />
              TurboModule Bridge
            </span>
            <button
              onClick={handleTestBridge}
              className="btn-press flex items-center gap-1 rounded-full border border-ink bg-white px-2 py-0.5 text-[9px] font-bold text-ink hover:bg-accent transition"
            >
              {truvideoPing === "idle" && (
                <>
                  <Zap className="h-2.5 w-2.5 text-indigo" />
                  <span>Test Bridge</span>
                </>
              )}
              {truvideoPing === "pinging" && (
                <>
                  <RefreshCw className="h-2.5 w-2.5 text-indigo animate-spin" />
                  <span>Bridging...</span>
                </>
              )}
              {truvideoPing === "done" && (
                <>
                  <Check className="h-2.5 w-2.5 text-green-600 stroke-[3]" />
                  <span className="text-green-800">0.8ms OK</span>
                </>
              )}
            </button>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2 text-[10px]">
            <div className="rounded-lg border border-ink/20 bg-white/90 p-2">
              <p className="text-ink/60">JNI Roundtrip</p>
              <p className="font-display text-sm font-bold text-ink">
                {truvideoPing === "done" ? "0.8 ms (Live)" : "1.2 ms (Hermes)"}
              </p>
            </div>
            <div className="rounded-lg border border-ink/20 bg-white/90 p-2">
              <p className="text-ink/60">Native Threads</p>
              <p className="font-display text-sm font-bold text-ink">Kotlin + Swift</p>
            </div>
          </div>
          {truvideoPing === "done" && (
            <div className="mt-2 rounded border border-green-600 bg-green-50 px-2 py-1 text-[9px] font-bold text-green-800 animate-pop flex items-center justify-between">
              <span>IPC Bridge ACK received</span>
              <span>100% Sync</span>
            </div>
          )}
        </div>
      );
    }

    if (project.id === "kickscore") {
      return (
        <div className="rounded-xl border-2 border-ink bg-accent/30 p-3 shadow-clay font-mono text-[11px]">
          <div className="flex items-center justify-between border-b border-ink/15 pb-2">
            <span className="flex items-center gap-1.5 font-bold text-ink">
              <Activity className="h-3.5 w-3.5 text-indigo" />
              Live Sports Match
            </span>
            <button
              onClick={() => setKickscoreLive(!kickscoreLive)}
              className="btn-press flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-[9px] font-bold text-white transition hover:bg-black"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
              {kickscoreLive ? "88' GOAL! ⚽" : "84' LIVE"}
            </button>
          </div>
          <div className="mt-2.5 flex items-center justify-between rounded-lg border border-ink/20 bg-white/90 p-2 font-display">
            <span className="text-xs font-bold text-ink">ARS</span>
            <div className="text-center">
              <span className="rounded bg-ink px-2.5 py-0.5 text-sm font-black text-paper">
                {kickscoreLive ? "3 - 1" : "2 - 1"}
              </span>
              {kickscoreLive && (
                <p className="text-[9px] font-mono text-indigo font-bold mt-0.5 animate-bounce">
                  ⚽ Saka 88&apos;
                </p>
              )}
            </div>
            <span className="text-xs font-bold text-ink">CHE</span>
          </div>
        </div>
      );
    }

    if (project.id === "visualible") {
      return (
        <div className="rounded-xl border-2 border-ink bg-clay-sky/40 p-3 shadow-clay font-mono text-[11px]">
          <div className="flex items-center justify-between border-b border-ink/15 pb-2">
            <span className="flex items-center gap-1.5 font-bold text-ink">
              <BookOpen className="h-3.5 w-3.5 text-indigo" />
              AI eBook Engine
            </span>
            <div className="flex items-center gap-1 rounded-md border border-ink/20 bg-white p-0.5 text-[9px]">
              <button
                onClick={() => setVisualibleMode("reader")}
                className={`rounded px-1.5 py-0.5 font-bold transition ${visualibleMode === "reader" ? "bg-ink text-paper" : "text-ink/60"
                  }`}
              >
                Reader
              </button>
              <button
                onClick={() => setVisualibleMode("ai")}
                className={`rounded px-1.5 py-0.5 font-bold transition ${visualibleMode === "ai" ? "bg-ink text-paper" : "text-ink/60"
                  }`}
              >
                AI Context
              </button>
            </div>
          </div>

          {visualibleMode === "reader" ? (
            <div className="mt-2 rounded-lg border border-ink/20 bg-white/90 p-2.5">
              <p className="text-[10px] text-ink/80 italic font-serif leading-snug">
                &ldquo;React Native bridges TurboModules directly into the Hermes bytecode runtime with sub-millisecond execution.&rdquo;
              </p>
              <div className="mt-2 flex items-center justify-between text-[9px] text-ink/60 font-mono border-t border-ink/10 pt-1">
                <span>Page 42 of 310</span>
                <span className="font-bold text-indigo">60 FPS Smooth Flip</span>
              </div>
            </div>
          ) : (
            <div className="mt-2 rounded-lg border border-ink/20 bg-white/90 p-2 animate-pop">
              <div className="flex items-center justify-between text-[9px] font-bold text-indigo">
                <span>AI Knowledge Graph</span>
                <span className="rounded bg-accent px-1 text-ink font-bold">Cached</span>
              </div>
              <p className="mt-1 text-[10px] text-ink/80 font-sans leading-tight">
                <strong>Hermes:</strong> Facebook&apos;s lightweight JS engine tuned for fast React Native app launches on Android.
              </p>
            </div>
          )}
        </div>
      );
    }

    if (project.id === "veels") {
      return (
        <div className="rounded-xl border-2 border-ink bg-clay-pink/40 p-3 shadow-clay font-mono text-[11px]">
          <div className="flex items-center justify-between border-b border-ink/15 pb-2">
            <span className="flex items-center gap-1.5 font-bold text-ink">
              <Play className="h-3.5 w-3.5 text-indigo" />
              Adaptive HLS Player
            </span>
            <button
              onClick={() => setVeelsPlaying(!veelsPlaying)}
              className="btn-press flex items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[9px] font-bold text-paper hover:bg-accent hover:text-ink transition"
            >
              {veelsPlaying ? (
                <>
                  <Pause className="h-2.5 w-2.5" />
                  <span>Streaming</span>
                </>
              ) : (
                <>
                  <Play className="h-2.5 w-2.5 fill-current" />
                  <span>Play HLS</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-2.5 rounded-lg border border-ink/20 bg-white/90 p-2">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-ink/70">1080p60 Adaptive Bitrate</span>
              <span className="font-bold text-indigo">4.8 Mbps</span>
            </div>
            {/* Scrubber progress */}
            <div className="mt-1.5 h-1.5 w-full rounded-full bg-ink/10 overflow-hidden">
              <div
                className={`h-full bg-indigo transition-all duration-500 ${veelsPlaying ? "w-3/4 animate-pulse" : "w-1/4"
                  }`}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[9px] text-ink/60">
              <span>{veelsPlaying ? "01:24 / 03:45" : "00:00 / 03:45"}</span>
              <span className="flex items-center gap-0.5">
                <Volume2 className="h-2.5 w-2.5 text-indigo" />
                {veelsPlaying ? "Stereo AAC" : "Muted"}
              </span>
            </div>
          </div>
        </div>
      );
    }

    if (project.id === "savekit") {
      const handleSaveRecord = () => {
        setSavekitWriting(true);
        setTimeout(() => setSavekitWriting(false), 2000);
      };

      return (
        <div className="rounded-xl border-2 border-ink bg-clay-mint/40 p-3 shadow-clay font-mono text-[11px]">
          <div className="flex items-center justify-between border-b border-ink/15 pb-2">
            <span className="flex items-center gap-1.5 font-bold text-ink">
              <Database className="h-3.5 w-3.5 text-indigo" />
              Offline SQLite Vault
            </span>
            <button
              onClick={handleSaveRecord}
              className="btn-press flex items-center gap-1 rounded-full border border-ink bg-white px-2 py-0.5 text-[9px] font-bold text-ink hover:bg-clay-mint transition"
            >
              {savekitWriting ? (
                <>
                  <Check className="h-2.5 w-2.5 text-green-600 stroke-[3]" />
                  <span>Written!</span>
                </>
              ) : (
                <span>Write Record</span>
              )}
            </button>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2 text-[10px]">
            <div className="rounded-lg border border-ink/20 bg-white/90 p-2">
              <p className="text-ink/60">Local Latency</p>
              <p className="font-display text-sm font-bold text-ink">&lt; 0.4 ms</p>
            </div>
            <div className="rounded-lg border border-ink/20 bg-white/90 p-2">
              <p className="text-ink/60">Encryption</p>
              <p className="font-display text-sm font-bold text-ink">AES-256 DB</p>
            </div>
          </div>
          {savekitWriting && (
            <div className="mt-2 rounded border border-green-600 bg-green-50 px-2 py-1 text-[9px] font-bold text-green-800 animate-pop">
              ✓ Encrypted blob saved to SQLite sandbox (0.3ms)
            </div>
          )}
        </div>
      );
    }

    if (project.id === "resumebloom") {
      const handleExportPdf = () => {
        setResumebloomExported(true);
        setTimeout(() => setResumebloomExported(false), 2200);
      };

      return (
        <div className="rounded-xl border-2 border-ink bg-clay-sky/40 p-3 shadow-clay font-mono text-[11px]">
          <div className="flex items-center justify-between border-b border-ink/15 pb-2">
            <span className="flex items-center gap-1.5 font-bold text-ink">
              <FileText className="h-3.5 w-3.5 text-indigo" />
              ATS Resume Studio
            </span>
            <button
              onClick={handleExportPdf}
              className="btn-press flex items-center gap-1 rounded-full border border-ink bg-white px-2 py-0.5 text-[9px] font-bold text-ink hover:bg-clay-sky transition"
            >
              {resumebloomExported ? (
                <>
                  <Check className="h-2.5 w-2.5 text-green-600 stroke-[3]" />
                  <span>Exported!</span>
                </>
              ) : (
                <span>Export PDF</span>
              )}
            </button>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2 text-[10px]">
            <div className="rounded-lg border border-ink/20 bg-white/90 p-2">
              <p className="text-ink/60">Templates</p>
              <p className="font-display text-sm font-bold text-ink">22+ ATS</p>
            </div>
            <div className="rounded-lg border border-ink/20 bg-white/90 p-2">
              <p className="text-ink/60">Privacy</p>
              <p className="font-display text-sm font-bold text-ink">100% Local</p>
            </div>
          </div>
          {resumebloomExported && (
            <div className="mt-2 rounded border border-green-600 bg-green-50 px-2 py-1 text-[9px] font-bold text-green-800 animate-pop">
              ✓ Watermark-free A4 vector PDF ready to share
            </div>
          )}
        </div>
      );
    }

    // Invoicely
    return (
      <div className="rounded-xl border-2 border-ink bg-clay-peach/40 p-3 shadow-clay font-mono text-[11px]">
        <div className="flex items-center justify-between border-b border-ink/15 pb-2">
          <span className="flex items-center gap-1.5 font-bold text-ink">
            <Receipt className="h-3.5 w-3.5 text-indigo" />
            Tax Invoice Suite
          </span>
          <div className="flex items-center gap-1 rounded-md border border-ink/20 bg-white p-0.5 text-[9px]">
            <button
              onClick={() => setInvoicelyTaxType("gst")}
              className={`rounded px-1.5 py-0.5 font-bold transition ${invoicelyTaxType === "gst" ? "bg-ink text-paper" : "text-ink/60"
                }`}
            >
              GST (18%)
            </button>
            <button
              onClick={() => setInvoicelyTaxType("vat")}
              className={`rounded px-1.5 py-0.5 font-bold transition ${invoicelyTaxType === "vat" ? "bg-ink text-paper" : "text-ink/60"
                }`}
            >
              VAT (20%)
            </button>
          </div>
        </div>
        <div className="mt-2.5 rounded-lg border border-ink/20 bg-white/90 p-2">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-ink/60">Subtotal: $1,200.00</span>
            <span className="font-mono text-[9px] font-bold text-indigo">
              {invoicelyTaxType === "gst" ? "+$216 GST" : "+$240 VAT"}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between border-t border-ink/10 pt-1">
            <span className="font-bold text-ink">Grand Total:</span>
            <span className="font-display font-bold text-ink text-xs">
              {invoicelyTaxType === "gst" ? "$1,416.00" : "$1,440.00"}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      {/* 1. Featured Production Apps Header */}
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="rounded-full border-2 border-ink bg-accent px-3 py-1 font-mono text-xs font-bold shadow-brutal-sm text-ink inline-flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> Featured Production Work
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl text-ink">
              Production Apps &amp; Modules
            </h2>
          </div>
          <p className="font-mono text-xs text-ink/60">// published &amp; live</p>
        </div>

        {/* Filter Pills & Interactive Search Bar */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Production", count: PERSONAL_DATA.featuredProjects.length },
              {
                id: "apps",
                label: "Mobile & Web",
                count: PERSONAL_DATA.featuredProjects.filter((p) => p.type === "apps").length,
              },
              {
                id: "sdk",
                label: "SDK & Turbo Modules",
                count: PERSONAL_DATA.featuredProjects.filter((p) => p.type === "sdk").length,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as typeof activeFilter)}
                className={`btn-press rounded-full border-2 border-ink px-4 py-1.5 font-mono text-xs font-bold transition shadow-brutal-sm ${activeFilter === tab.id
                    ? "bg-ink text-paper"
                    : "bg-white text-ink hover:bg-clay-sky"
                  }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>

          {/* Quick Technology Filter Bar */}
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech (e.g. SQLite, HLS)..."
              className="w-full rounded-full border-2 border-ink bg-white pl-8 pr-8 py-1.5 font-mono text-xs text-ink placeholder:text-ink/40 shadow-brutal-sm focus:outline-none focus:border-indigo"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink/50 hover:text-ink"
                title="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </Reveal>

      {/* Production Projects Grid */}
      <motion.div layout className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              key={project.id}
            >
              <article className="clay-brutal group flex h-full flex-col justify-between rounded-clay bg-white p-5 sm:p-6 transition-all hover:-translate-y-1">
                <div>
                  {/* Top Meta Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-ink/15 pb-3">
                    <span className="font-mono text-[10px] sm:text-[11px] font-bold text-ink/60 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-ink bg-clay-sky px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink whitespace-nowrap">
                      {project.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-4 font-display text-2xl font-bold text-ink group-hover:text-indigo transition">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs font-semibold text-indigo mt-0.5">
                    {project.subtitle}
                  </p>

                  {/* Interactive Visual Mockup */}
                  <div className="mt-4">
                    {renderProjectVisualMockup(project)}
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-xs sm:text-sm text-ink/80 leading-relaxed font-sans">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5 pt-3 border-t border-ink/10">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-full border border-ink/20 bg-paper px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t-2 border-dashed border-ink/15">
                    {project.links.map((link, lIdx) => (
                      <a
                        key={lIdx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold text-ink shadow-brutal-sm transition hover:bg-ink hover:text-paper"
                      >
                        {renderLinkIcon(link.type)}
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3 text-ink/50 group-hover:text-paper" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
          {filteredProjects.length === 0 && (
            <div className="col-span-full rounded-clay border-2 border-dashed border-ink/30 bg-white p-8 text-center font-mono">
              <p className="text-sm font-bold text-ink">No production projects match &quot;{searchQuery}&quot;</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("all");
                }}
                className="mt-3 rounded-full border-2 border-ink bg-accent px-4 py-1.5 text-xs font-bold text-ink shadow-brutal-sm hover:bg-ink hover:text-paper transition"
              >
                Reset Filter
              </button>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 2. Featured AI / WebGPU Project — VoxSub */}
      <div className="mt-16">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t-2 border-dashed border-ink/20 pt-12">
            <div>
              <span className="rounded-full border-2 border-ink bg-clay-pink px-3 py-1 font-mono text-xs font-bold shadow-brutal-sm text-ink inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-indigo" /> Featured AI &amp; WebGPU Project
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl text-ink">
                VoxSub — Client-Side AI Video Subtitle &amp; Hindi/Hinglish Studio
              </h3>
              <p className="mt-1 font-mono text-xs text-ink/70">
                // 100% browser-based Whisper + NLLB-200 • zero video uploads
              </p>
            </div>
            <p className="font-mono text-xs text-indigo font-bold whitespace-nowrap">
              AI / WebGPU / Frontend Engineering
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <article className="clay-brutal mt-8 rounded-clay bg-white p-5 sm:p-8">
            {/* Top Meta Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-ink/15 pb-4">
              <span className="font-mono text-[10px] sm:text-xs font-bold text-ink/60 uppercase tracking-wider">
                AI / WebGPU / Frontend Engineering
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-ink bg-accent px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink whitespace-nowrap">
                  100% Browser-Based
                </span>
                <span className="rounded-full border border-ink bg-clay-pink px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink whitespace-nowrap">
                  $0 Server Cost
                </span>
              </div>
            </div>

            {/* Title, Summary & Interactive WebGPU Subtitle Mockup */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-sm sm:text-base text-ink/85 leading-relaxed font-sans">
                  A 100% browser-based, zero-backend AI video player that transcribes English/Japanese speech and translates it into live Hinglish (Roman), Hindi, or Dual subtitles using WebGPU &amp; WebAssembly — with zero video uploads and $0 server cost.
                </p>
              </div>

              {/* Interactive VoxSub Cinema Subtitle Preview */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border-2 border-ink bg-clay-pink/30 p-3.5 shadow-clay font-mono text-[11px]">
                  <div className="flex items-center justify-between border-b border-ink/15 pb-2">
                    <span className="flex items-center gap-1.5 font-bold text-ink">
                      <Sparkles className="h-3.5 w-3.5 text-indigo" />
                      VoxSub Live Studio
                    </span>
                    <div className="flex items-center gap-1 rounded-md border border-ink/20 bg-white p-0.5 text-[9px]">
                      {(["hinglish", "hindi", "dual"] as const).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setVoxsubMode(mode)}
                          className={`rounded px-1.5 py-0.5 font-bold capitalize transition ${
                            voxsubMode === mode ? "bg-ink text-paper" : "text-ink/60"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2.5 rounded-lg border border-ink/20 bg-ink p-2.5 text-paper">
                    <div className="flex items-center justify-between text-[9px] text-paper/60">
                      <span>00:25 Chunk • Whisper + NLLB-200</span>
                      <span className="text-accent font-bold">WebGPU</span>
                    </div>
                    <p className="mt-2 text-center font-sans text-xs font-semibold leading-snug text-accent">
                      {voxsubMode === "hinglish" &&
                        "Browser ke andar hi AI speech-to-Hinglish chal raha hai — zero upload!"}
                      {voxsubMode === "hindi" &&
                        "ब्राउज़र के अंदर ही AI सबटाइटल और अनुवाद चल रहा है — ज़ीरो अपलोड!"}
                      {voxsubMode === "dual" &&
                        "In-browser AI subtitles with zero uploads / बिना अपलोड के लाइव सबटाइटल"}
                    </p>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[9px] font-bold text-ink/70">
                    <span>16 kHz Mono Web Audio</span>
                    <span>Export: .SRT / .VTT</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Highlights */}
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                <p className="font-display text-sm font-bold text-ink">
                  Privacy-First Zero-Server Architecture
                </p>
                <p className="mt-1.5 text-xs text-ink/80 leading-relaxed font-sans">
                  Runs Whisper (Tiny / Base / Small / Large v3 Turbo) and NLLB-200 translation completely inside a dedicated browser Web Worker via <code className="font-mono text-[11px] bg-white px-1 rounded border border-ink/10">@huggingface/transformers</code> (WebGPU with automatic WASM fallback).
                </p>
              </div>

              <div className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                <p className="font-display text-sm font-bold text-ink">
                  Progressive 25s Chunk Streaming
                </p>
                <p className="mt-1.5 text-xs text-ink/80 leading-relaxed font-sans">
                  Extracts and normalizes 16 kHz mono audio in-browser via Web Audio API, skips silence, and merges broken speech fragments into full sentences before translation so subtitles stream live while watching.
                </p>
              </div>

              <div className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                <p className="font-display text-sm font-bold text-ink">
                  Custom Devanagari-to-Hinglish Engine
                </p>
                <p className="mt-1.5 text-xs text-ink/80 leading-relaxed font-sans">
                  Deterministic transliterator that converts Hindi output into clean, readable Roman Hinglish while preserving English/tech acronyms.
                </p>
              </div>

              <div className="rounded-xl border-2 border-ink/15 bg-paper p-4 sm:col-span-1 lg:col-span-2">
                <p className="font-display text-sm font-bold text-ink">
                  Pro Cinema Player &amp; Fullscreen Subtitles
                </p>
                <p className="mt-1.5 text-xs text-ink/80 leading-relaxed font-sans">
                  Custom player container supporting true fullscreen styled captions, Picture-in-Picture WebVTT tracks, keyboard shortcuts (Space, F, C, M, Arrow keys), subtitle sync offset (±0.2s), and optional browser Hindi voice-over.
                </p>
              </div>

              <div className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                <p className="font-display text-sm font-bold text-ink">
                  Live Focus &amp; Export
                </p>
                <p className="mt-1.5 text-xs text-ink/80 leading-relaxed font-sans">
                  Single-sentence &ldquo;Live Focus&rdquo; view alongside a searchable/editable Transcript drawer with 1-click <code className="font-mono text-[11px] bg-white px-1 rounded border border-ink/10">.SRT</code> and <code className="font-mono text-[11px] bg-white px-1 rounded border border-ink/10">.VTT</code> export.
                </p>
              </div>
            </div>

            {/* Tech Stack Tags */}
            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-ink/10 pt-4">
              {[
                "React",
                "TypeScript",
                "Vite",
                "WebGPU",
                "WebAssembly",
                "Transformers.js",
                "Whisper",
                "NLLB-200",
                "Web Workers",
                "Web Audio API",
                "Vitest",
                "GitHub Actions",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink/20 bg-paper px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink/80"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t-2 border-dashed border-ink/15 pt-4">
              <a
                href="https://bhagwat018.github.io/VoxSub/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-4 py-1.5 font-mono text-[11px] font-bold text-ink shadow-brutal-sm transition hover:bg-ink hover:text-paper"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Live Demo</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>

              <a
                href="https://github.com/Bhagwat018/VoxSub"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-4 py-1.5 font-mono text-[11px] font-bold text-ink shadow-brutal-sm transition hover:bg-ink hover:text-paper"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </article>
        </Reveal>
      </div>

      {/* 3. Featured Civic Tech & AI Project — JalProof Indore */}
      <div className="mt-16">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t-2 border-dashed border-ink/20 pt-12">
            <div>
              <span className="rounded-full border-2 border-ink bg-clay-sky px-3 py-1 font-mono text-xs font-bold shadow-brutal-sm text-ink inline-flex items-center gap-1.5">
                <Droplets className="h-3.5 w-3.5 text-indigo" /> Featured Project &amp; Achievement
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl text-ink">
                JalProof Indore — AI-Verified Civic Water Conservation Platform
              </h3>
              <p className="mt-1 font-mono text-xs text-ink/70">
                // zero-upload privacy-first architecture • built for Indore&apos;s dry season
              </p>
            </div>
            <p className="font-mono text-xs text-indigo font-bold whitespace-nowrap">
              Civic Tech • Gemini Vision
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <article className="clay-brutal mt-8 rounded-clay bg-white p-5 sm:p-8">
            {/* Top Meta Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-ink/15 pb-4">
              <span className="font-mono text-[10px] sm:text-xs font-bold text-ink/60 uppercase tracking-wider">
                Cross-Platform App &amp; AI Backend • Indore, MP
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-ink bg-clay-mint px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink whitespace-nowrap">
                  Zero-Upload Privacy
                </span>
                <span className="rounded-full border border-ink bg-accent px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink whitespace-nowrap">
                  Google Gemini Vision
                </span>
              </div>
            </div>

            {/* Problem Statement + Interactive Playground */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-md border border-ink/20 bg-clay-peach/60 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                  Why I Built This — The Problem in Indore
                </span>
                <p className="mt-3 text-sm sm:text-base text-ink/85 leading-relaxed font-sans">
                  During this dry season, Indore is facing acute water scarcity (&ldquo;pani kam hai&rdquo;) across residential wards, making household water conservation critical. Traditional civic apps fail because users hesitate to upload private home videos to cloud servers, and cloud video storage + bandwidth costs make free civic apps unsustainable.
                </p>
                <p className="mt-3 text-xs sm:text-sm text-ink/80 leading-relaxed font-sans">
                  I engineered a <strong className="text-ink">Zero-Upload Architecture</strong> where raw 10-second proof videos <strong className="text-ink">never leave the user&apos;s device</strong>—combining on-device video storage, in-memory keyframe extraction, and server-side AI + anti-cheat verification.
                </p>
              </div>

              {/* Interactive JalProof Pipeline & Impact Receipt Mockup */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border-2 border-ink bg-clay-sky/40 p-3.5 shadow-clay font-mono text-[11px]">
                  <div className="flex items-center justify-between border-b border-ink/15 pb-2">
                    <span className="flex items-center gap-1.5 font-bold text-ink">
                      <Droplets className="h-3.5 w-3.5 text-indigo" />
                      JalProof Engine
                    </span>
                    <div className="flex items-center gap-1 rounded-md border border-ink/20 bg-white p-0.5 text-[9px]">
                      <button
                        onClick={() => setJalproofTab("vault")}
                        className={`rounded px-1.5 py-0.5 font-bold transition ${jalproofTab === "vault" ? "bg-ink text-paper" : "text-ink/60"
                          }`}
                      >
                        Zero-Upload
                      </button>
                      <button
                        onClick={() => setJalproofTab("receipt")}
                        className={`rounded px-1.5 py-0.5 font-bold transition ${jalproofTab === "receipt" ? "bg-ink text-paper" : "text-ink/60"
                          }`}
                      >
                        Impact Receipt
                      </button>
                    </div>
                  </div>

                  {jalproofTab === "vault" ? (
                    <div className="mt-2.5 space-y-2">
                      <div className="grid grid-cols-2 gap-2 text-[10px]">
                        <div className="rounded-lg border border-ink/20 bg-white/90 p-2">
                          <p className="text-ink/60">Raw Video Uploaded</p>
                          <p className="font-display text-sm font-bold text-ink">0 Bytes</p>
                        </div>
                        <div className="rounded-lg border border-ink/20 bg-white/90 p-2">
                          <p className="text-ink/60">AI Payload</p>
                          <p className="font-display text-sm font-bold text-ink">2× 256px JPG</p>
                        </div>
                      </div>
                      <div className="rounded-lg border border-green-600 bg-green-50 px-2.5 py-1.5 text-[9px] font-bold text-green-800 flex items-center justify-between">
                        <span>✓ SHA-256 + Gemini Vision Verified</span>
                        <span>4/day IST Cap</span>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2.5 rounded-lg border border-ink/20 bg-white/90 p-2.5 animate-pop">
                      <div className="flex items-center justify-between text-[9px] font-bold text-indigo">
                        <span>JalProof Civic Impact Receipt</span>
                        <span className="rounded bg-accent px-1.5 py-0.5 text-ink">7-Day Streak</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[10px]">
                        <span className="text-ink/70">RO Reject + Greywater Reuse</span>
                        <span className="font-bold text-ink">140 L Saved</span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between border-t border-ink/10 pt-1.5 text-[10px]">
                        <span className="text-ink/60">Est. Tanker Savings (₹0.90/L)</span>
                        <span className="font-display text-xs font-bold text-indigo">₹126.00</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Solution & Architecture 4-Pillar Grid */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                  <Lock className="h-4 w-4 text-indigo flex-shrink-0" />
                  100% Local Video Vault
                </div>
                <p className="mt-1.5 text-xs text-ink/80 leading-relaxed font-sans">
                  Videos are recorded live (gallery uploads blocked) and stored exclusively on-device (<code className="font-mono text-[11px] bg-white px-1 rounded border border-ink/10">expo-file-system</code> + <code className="font-mono text-[11px] bg-white px-1 rounded border border-ink/10">expo-sqlite</code> on Android/iOS; <code className="font-mono text-[11px] bg-white px-1 rounded border border-ink/10">IndexedDB</code> Blobs on Web), with an auto-cleanup toggle that purges heavy video files after verification while keeping lightweight receipts.
                </p>
              </div>

              <div className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                  <Sparkles className="h-4 w-4 text-indigo flex-shrink-0" />
                  In-Memory AI Verification
                </div>
                <p className="mt-1.5 text-xs text-ink/80 leading-relaxed font-sans">
                  Extracts only <strong>2 compressed JPEG keyframes (256px)</strong> in memory and sends them with a <strong>SHA-256 file fingerprint</strong> to the backend, where <strong>Google Gemini Vision</strong> verifies genuine Indian household water-saving actions (RO reject water reuse, bucket bath, wet-cloth vehicle wash, tap/leak fix, greywater reuse) and estimates litres saved.
                </p>
              </div>

              <div className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                  <Server className="h-4 w-4 text-indigo flex-shrink-0" />
                  Anti-Cheat &amp; IST Streak Engine
                </div>
                <p className="mt-1.5 text-xs text-ink/80 leading-relaxed font-sans">
                  Backend enforces atomic SQLite transactions, duplicate SHA-256 hash rejection (<code className="font-mono text-[11px] bg-white px-1 rounded border border-ink/10">409</code>), a 4/day IST rate cap (<code className="font-mono text-[11px] bg-white px-1 rounded border border-ink/10">429</code>), a 10-minute cooldown, server-side score bounds, and 7-day streak milestones.
                </p>
              </div>

              <div className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                  <Trophy className="h-4 w-4 text-indigo flex-shrink-0" />
                  Indore Civic Leaderboard &amp; Impact Card
                </div>
                <p className="mt-1.5 text-xs text-ink/80 leading-relaxed font-sans">
                  Features a live Indore activity ticker, All-Indore rankings, My-Ward rankings, a Ward-vs-Ward Battle, and a downloadable/shareable <strong>JalProof Civic Impact Receipt</strong> showing litres saved and estimated tanker savings (₹0.90/L).
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 space-y-2.5 border-t border-ink/10 pt-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] font-bold uppercase text-ink/60 mr-1">Frontend:</span>
                {[
                  "React Native (Expo SDK 54+)",
                  "Expo Router",
                  "TypeScript",
                  "expo-camera",
                  "expo-sqlite",
                  "IndexedDB",
                  "WebRTC/MediaRecorder",
                  "lucide-react-native",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ink/20 bg-paper px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] font-bold uppercase text-ink/60 mr-1">Backend:</span>
                {[
                  "Node.js",
                  "Express",
                  "TypeScript",
                  "SQLite (better-sqlite3)",
                  "JWT Auth",
                  "Multer",
                  "@google/genai (Gemini Vision)",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ink/20 bg-paper px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] font-bold uppercase text-ink/60 mr-1">Deployment:</span>
                <span className="rounded-full border border-ink/20 bg-clay-sky/50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink">
                  Frontend on Vercel
                </span>
                <span className="rounded-full border border-ink/20 bg-clay-mint/50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink">
                  Backend on Render
                </span>
              </div>
            </div>

            {/* Action Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t-2 border-dashed border-ink/15 pt-4">
              <a
                href="https://github.com/Bhagwat018/jalproof-indore"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-4 py-1.5 font-mono text-[11px] font-bold text-ink shadow-brutal-sm transition hover:bg-ink hover:text-paper"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>

              <a
                href="https://jalproof-indore.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-4 py-1.5 font-mono text-[11px] font-bold text-ink shadow-brutal-sm transition hover:bg-ink hover:text-paper"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Live API</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </article>
        </Reveal>
      </div>

      {/* 3. Independent / Solo Developed Apps Subsection */}
      <div className="mt-16">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t-2 border-dashed border-ink/20 pt-12">
            <div>
              <span className="rounded-full border-2 border-ink bg-clay-mint px-3 py-1 font-mono text-xs font-bold shadow-brutal-sm text-ink inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" /> Independent &amp; Solo Built
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl text-ink">
                Independent Products &amp; Offline Utilities
              </h3>
              <p className="mt-1 font-mono text-xs text-ink/70">
                // built &amp; launched end-to-end as independent consumer products
              </p>
            </div>
            <p className="font-mono text-xs text-indigo font-bold">{filteredIndependentProjects.length} Apps Published</p>
          </div>
        </Reveal>

        {/* Independent Projects Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredIndependentProjects.map((project, idx) => (
            <Reveal key={idx} delay={idx * 80}>
              <article className="clay-brutal group flex h-full flex-col justify-between rounded-clay bg-white p-5 sm:p-6 transition-all hover:-translate-y-1">
                <div>
                  {/* Top Meta Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-ink/15 pb-3">
                    <span className="font-mono text-[10px] sm:text-[11px] font-bold text-ink/60 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-ink bg-clay-mint px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink whitespace-nowrap">
                      {project.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-4 font-display text-2xl font-bold text-ink group-hover:text-indigo transition">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs font-semibold text-indigo mt-0.5">
                    {project.subtitle}
                  </p>

                  {/* Interactive Visual Mockup */}
                  <div className="mt-4">
                    {renderProjectVisualMockup(project)}
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-xs sm:text-sm text-ink/80 leading-relaxed font-sans">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5 pt-3 border-t border-ink/10">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-full border border-ink/20 bg-paper px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t-2 border-dashed border-ink/15">
                    {project.links.map((link, lIdx) => (
                      <a
                        key={lIdx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold text-ink shadow-brutal-sm transition hover:bg-ink hover:text-paper"
                      >
                        {renderLinkIcon(link.type)}
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3 text-ink/50 group-hover:text-paper" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* 4. NPM Packages Section */}
      <div className="mt-16">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t-2 border-dashed border-ink/20 pt-12">
            <div>
              <span className="rounded-full border-2 border-ink bg-clay-peach px-3 py-1 font-mono text-xs font-bold shadow-brutal-sm text-ink">
                Open Source &amp; Tooling
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl text-ink">
                NPM Packages
              </h3>
            </div>
            <p className="font-mono text-xs text-ink/60">// developer utilities</p>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PERSONAL_DATA.npmPackages.map((pkg, idx) => (
            <Reveal key={idx} delay={idx * 80}>
              <div className="clay-brutal h-full rounded-clay bg-panel p-6 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between border-b-2 border-dashed border-ink/15 pb-3">
                    <span className="flex items-center gap-2 font-mono text-xs font-bold text-ink">
                      <Terminal className="h-4 w-4 text-indigo" />
                      NPM Package
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full border border-ink bg-clay-mint px-2 py-0.5 font-mono text-[9px] font-bold text-ink">
                        {pkg.version}
                      </span>
                      <span className="rounded-full border border-ink bg-accent px-2 py-0.5 font-mono text-[9px] font-bold text-ink">
                        TypeScript
                      </span>
                    </div>
                  </div>

                  <h4 className="mt-3 font-mono text-base font-bold text-ink break-all group-hover:text-indigo transition">
                    {pkg.title}
                  </h4>

                  <p className="mt-2 text-xs sm:text-sm text-ink/80 leading-relaxed font-sans">
                    {pkg.description}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-ink/10">
                    {pkg.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-full border border-ink/20 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-ink/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* 1-Click Copy Install Command Box */}
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t-2 border-dashed border-ink/15">
                    <button
                      onClick={() => handleCopyCommand(pkg.installCommand, pkg.id)}
                      className="btn-press flex items-center justify-between gap-2 rounded-lg border-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] text-ink shadow-brutal-sm hover:bg-clay-sky transition group/btn max-w-full overflow-hidden"
                    >
                      <span className="truncate">{pkg.installCommand}</span>
                      {copiedPkg === pkg.id ? (
                        <Check className="h-3.5 w-3.5 flex-shrink-0 text-green-600 stroke-[3]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 flex-shrink-0 text-ink/60 group-hover/btn:text-ink" />
                      )}
                    </button>

                    <a
                      href={pkg.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex items-center justify-center gap-1 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold text-ink shadow-brutal-sm hover:bg-ink hover:text-paper transition flex-shrink-0"
                    >
                      <Package className="h-3 w-3" />
                      <span>View NPM</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
