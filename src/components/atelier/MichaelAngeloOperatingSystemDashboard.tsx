import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Cpu,
  Database,
  Layers,
  Activity,
  ShieldCheck,
  ShieldAlert,
  Zap,
  Globe,
  FileText,
  FileCode2,
  CheckCircle2,
  Clock,
  Play,
  RotateCw,
  ExternalLink,
  Users,
  Search,
  Terminal,
  Settings,
  ChevronRight,
  BarChart3,
  Award,
  Sparkles,
  Lock,
  AlertTriangle,
  Send,
  Eye,
  Check,
  X,
  Server,
  Workflow,
  Key,
} from 'lucide-react';

import vitruvianCyberImg from '../../assets/images/michael_vitruvian_cyber_1784993777789.jpg';
import codeDaVinciImg from '../../assets/images/code_da_vinci_vitruvian_1784873592521.jpg';
import painterModeImg from '../../assets/images/michael_painter_mode_1784873553665.jpg';
import architectModeImg from '../../assets/images/michael_architect_mode_1784873568851.jpg';

interface MissionItem {
  id: string;
  num: string;
  title: string;
  category: string;
  status: 'RUNNING' | 'QUEUED' | 'WAITING' | 'COMPLETE';
  progress: number;
}

interface AgentNode {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'busy' | 'idle';
  avatarUrl?: string;
}

const INITIAL_MISSIONS: MissionItem[] = [
  { id: 'm1', num: '01', title: 'Competitive Analysis Report', category: 'Market Intelligence', status: 'RUNNING', progress: 73 },
  { id: 'm2', num: '02', title: 'Investor Deck Creation', category: 'Strategy & Finance', status: 'QUEUED', progress: 0 },
  { id: 'm3', num: '03', title: 'Customer Feedback Synthesis', category: 'Voice of Customer', status: 'QUEUED', progress: 0 },
  { id: 'm4', num: '04', title: 'Product Requirements Draft', category: 'R&D', status: 'WAITING', progress: 0 },
  { id: 'm5', num: '05', title: 'Regulatory Compliance Check', category: 'Legal / Compliance', status: 'WAITING', progress: 0 },
];

const AGENTS: AgentNode[] = [
  { id: 'a1', name: 'Strategos', role: 'Market & Strategy', status: 'active' },
  { id: 'a2', name: 'Analytos', role: 'Data & Insights', status: 'active' },
  { id: 'a3', name: 'Researcher', role: 'Web & Docs', status: 'active' },
  { id: 'a4', name: 'Scribe', role: 'Content & Narrative', status: 'active' },
  { id: 'a5', name: 'Reviewer', role: 'Quality & Critique', status: 'active' },
];

export const MichaelAngeloOperatingSystemDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'MISSION' | 'CORTEX' | 'RUNTIME' | 'APPROVALS' | 'VERIFIER' | 'FABRIC' | 'TOOLS' | 'LOGS' | 'SETTINGS'>('MISSION');
  const [missions, setMissions] = useState<MissionItem[]>(INITIAL_MISSIONS);
  const [selectedMission, setSelectedMission] = useState<MissionItem>(INITIAL_MISSIONS[0]);
  const [activeApprovalModal, setActiveApprovalModal] = useState<string | null>(null);
  const [approvalStatus, setApprovalStatus] = useState<Record<string, 'PENDING' | 'APPROVED' | 'REJECTED'>>({
    gate1: 'PENDING',
    gate2: 'PENDING',
  });

  const [timerSeconds, setTimerSeconds] = useState(1122); // 00:18:42
  const [tokensCount, setTokensCount] = useState(1240000);
  const [logs, setLogs] = useState([
    { time: '12:45:21', text: 'Mission started: Competitive Analysis Report', icon: 'start' },
    { time: '12:45:22', text: 'Intent analyzed and mission plan created', icon: 'plan' },
    { time: '12:45:24', text: 'Web search executed (15 queries)', icon: 'search' },
    { time: '12:45:37', text: '24 sources retrieved and indexed', icon: 'docs' },
    { time: '12:46:02', text: 'Competitor data extracted and normalized', icon: 'data' },
    { time: '12:46:18', text: 'Market trends analysis complete', icon: 'check' },
    { time: '12:46:43', text: 'Insights synthesis in progress', icon: 'sync' },
    { time: '12:47:01', text: 'Approval gate triggered: Executive Review', icon: 'shield' },
  ]);

  // Live timer & simulation effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
      setTokensCount((prev) => prev + Math.floor(Math.random() * 450 + 50));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatElapsed = (sec: number) => {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleApproveGate = (gateKey: string) => {
    setApprovalStatus((prev) => ({ ...prev, [gateKey]: 'APPROVED' }));
    setActiveApprovalModal(null);
    setLogs((prev) => [
      { time: new Date().toLocaleTimeString(), text: `Zatwierdzono bramę bezpieczeństwa: ${gateKey.toUpperCase()}`, icon: 'check' },
      ...prev,
    ]);
  };

  return (
    <div className="w-full bg-[#0d0c0a] text-[#e2d5bc] font-serif rounded-2xl border-4 border-[#3a2e1d] shadow-[0_0_50px_rgba(0,0,0,0.9)] overflow-hidden relative selection:bg-amber-800 selection:text-amber-100">
      {/* Background Ornament Texture overlay */}
      <div className="absolute inset-0 bg-[radial-[#2a1f10_1px,transparent_1px])] [background-size:16px_16px] opacity-20 pointer-events-none" />

      {/* TOP HEADER BAR - 1:1 Renaissance Cyber Operating System Bar */}
      <header className="relative z-10 bg-gradient-to-r from-[#17130e] via-[#241c13] to-[#17130e] border-b-2 border-[#4a3922] p-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        {/* Left MA Monogram Crest */}
        <div className="flex items-center gap-4">
          <div className="relative w-14 h-14 rounded-full bg-gradient-to-b from-[#4a3a22] to-[#120f0a] p-1 border-2 border-[#8c6d3b] shadow-[0_0_20px_rgba(140,109,59,0.4)] flex items-center justify-center group cursor-pointer">
            <img
              src={vitruvianCyberImg}
              alt="Michael Angelo Crest"
              className="w-full h-full rounded-full object-cover border border-[#b89552]"
            />
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-[#17130e] animate-pulse" />
          </div>

          <div>
            <h1 className="text-xl md:text-2xl font-serif font-bold tracking-wider bg-gradient-to-r from-[#f0e2c8] via-[#d4af37] to-[#f0e2c8] bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              MICHAEL ANGELO
            </h1>
            <p className="text-[11px] font-mono tracking-widest text-[#a68c5b] uppercase font-semibold">
              AI AGENT OPERATING SYSTEM • v0.4 ATELIER
            </p>
          </div>
        </div>

        {/* Center System Status Gauges */}
        <div className="hidden lg:flex items-center gap-6 px-5 py-2 bg-[#100d0a] rounded-xl border border-[#3d301c] shadow-inner font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-[#8c744c]">STATUS:</span>
            <span className="font-bold text-emerald-400">OPTIMAL</span>
          </div>

          <div className="h-4 w-[1px] bg-[#3d301c]" />

          <div className="flex items-center gap-2">
            <span className="text-[#8c744c]">CORTEX LOAD:</span>
            <span className="font-bold text-amber-300">73%</span>
            <div className="w-16 h-3 bg-[#1e1811] rounded-full overflow-hidden border border-[#4a3922]">
              <div className="h-full bg-gradient-to-r from-amber-600 to-amber-400 w-[73%]" />
            </div>
          </div>

          <div className="h-4 w-[1px] bg-[#3d301c]" />

          <div className="flex items-center gap-2">
            <span className="text-[#8c744c]">TOKENS:</span>
            <span className="font-bold text-[#f0e2c8]">{(tokensCount / 1000000).toFixed(2)}M</span>
          </div>
        </div>

        {/* Right User Master Selector */}
        <div className="flex items-center gap-3 bg-[#100d0a] p-1.5 pr-4 rounded-xl border border-[#3d301c]">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#8c6d3b]">
            <img
              src={codeDaVinciImg}
              alt="Leonardo Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left font-mono">
            <span className="text-[9px] text-[#8c744c] uppercase block leading-none font-bold">MASTER</span>
            <span className="text-xs font-bold text-amber-200">Leonardo da Vinci</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER: SIDEBAR + BENTO DASHBOARD GRID */}
      <div className="relative z-10 flex flex-col xl:flex-row min-h-[780px] bg-[#0d0c0a]">
        {/* LEFT NAVIGATION SIDEBAR */}
        <aside className="w-full xl:w-64 bg-[#14100c] border-b xl:border-b-0 xl:border-r-2 border-[#3a2e1d] p-4 flex flex-col justify-between shrink-0 space-y-6">
          <nav className="space-y-1.5 font-mono text-xs">
            {[
              { id: 'MISSION', label: 'Mission Studio', icon: Compass, count: '2 ACTIVE' },
              { id: 'CORTEX', label: 'Cortex', icon: Cpu, count: '98%' },
              { id: 'RUNTIME', label: 'Runtime', icon: Activity, count: 'LIVE' },
              { id: 'APPROVALS', label: 'Approvals', icon: ShieldCheck, count: '2 PENDING' },
              { id: 'VERIFIER', label: 'Verifier (7 Gates)', icon: Lock, count: '100%' },
              { id: 'FABRIC', label: 'Model Fabric', icon: Layers, count: '5 MODELS' },
              { id: 'TOOLS', label: 'Tools & Skills', icon: Terminal, count: '9 ACTIVE' },
              { id: 'LOGS', label: 'Activity Log', icon: FileText, count: 'STREAM' },
              { id: 'SETTINGS', label: 'Settings', icon: Settings, count: '' },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition cursor-pointer border ${
                    isActive
                      ? 'bg-gradient-to-r from-[#382b18] to-[#211a10] border-[#b89552] text-amber-200 font-bold shadow-lg shadow-amber-950/40'
                      : 'bg-[#18130e] border-[#2d2417] text-[#aa9573] hover:border-[#5a4628] hover:text-[#e2d5bc]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-[#8c744c]'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.count && (
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                        isActive
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-[#0f0c09] text-[#7a6745] border border-[#2a2215]'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Bottom Classical Sculptor Artwork Frame */}
          <div className="relative rounded-xl overflow-hidden border-2 border-[#4a3922] bg-[#14100c] p-2 space-y-2">
            <div className="h-28 overflow-hidden rounded-lg border border-[#3d301c] relative">
              <img
                src={painterModeImg}
                alt="Artifex Intelligentia"
                className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a] via-transparent to-transparent" />
            </div>
            <div className="text-center font-serif text-[10px] text-[#b89552] tracking-widest uppercase">
              ARTIFEX INTELLIGENTIA
              <span className="block text-[8px] text-[#7a6745]">OPUS EXCELLENTIA</span>
            </div>
          </div>
        </aside>

        {/* MAIN BENTO GRID DASHBOARD AREA - 1:1 REPRODUCTION OF ATELIER LIVE UI */}
        <main className="flex-1 p-4 md:p-6 space-y-6 overflow-y-auto max-h-[85vh]">
          {/* TOP BENTO ROW: MISSION STUDIO | RUNTIME | AGENT TREE & APPROVALS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 1. MISSION STUDIO (Col 1-3) */}
            <div className="lg:col-span-3 bg-[#14100c] rounded-2xl border-2 border-[#3d301c] p-4 space-y-4 shadow-xl relative">
              <div className="flex items-center justify-between border-b border-[#2d2417] pb-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-amber-400" />
                  <h2 className="font-serif font-bold text-base text-[#f0e2c8] tracking-wide">
                    MISSION STUDIO
                  </h2>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                  2 ACTIVE
                </span>
              </div>

              {/* Subheader status metrics */}
              <div className="grid grid-cols-4 gap-1 text-center font-mono text-[10px] bg-[#0b0a08] p-2 rounded-xl border border-[#2a2215]">
                <div>
                  <span className="text-[#8c744c] block text-[9px]">ONGOING</span>
                  <span className="font-bold text-amber-300">2</span>
                </div>
                <div>
                  <span className="text-[#8c744c] block text-[9px]">QUEUED</span>
                  <span className="font-bold text-sky-300">1</span>
                </div>
                <div>
                  <span className="text-[#8c744c] block text-[9px]">WAITING</span>
                  <span className="font-bold text-purple-300">1</span>
                </div>
                <div>
                  <span className="text-[#8c744c] block text-[9px]">DONE</span>
                  <span className="font-bold text-emerald-400">12</span>
                </div>
              </div>

              {/* Mission List */}
              <div className="space-y-2 font-mono text-xs">
                {missions.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMission(m)}
                    className={`p-3 rounded-xl border transition cursor-pointer space-y-1.5 ${
                      selectedMission.id === m.id
                        ? 'bg-[#261d12] border-amber-500/80 text-amber-100 shadow-lg'
                        : 'bg-[#18130e] border-[#2d2417] text-[#a69272] hover:border-[#5a4628]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-amber-400">MISSION {m.num}</span>
                      {m.status === 'RUNNING' && (
                        <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold animate-pulse">
                          RUNNING
                        </span>
                      )}
                      {m.status === 'QUEUED' && (
                        <span className="px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40">
                          QUEUED
                        </span>
                      )}
                      {m.status === 'WAITING' && (
                        <span className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                          WAITING
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif font-bold text-xs leading-snug text-[#f0e2c8]">
                      {m.title}
                    </h3>
                    <p className="text-[10px] text-[#7a6745]">{m.category}</p>

                    {m.status === 'RUNNING' && (
                      <div className="w-full h-1.5 bg-[#0f0c09] rounded-full overflow-hidden border border-[#3d301c] mt-1">
                        <div
                          className="h-full bg-gradient-to-r from-amber-600 to-amber-400 transition-all duration-500"
                          style={{ width: `${m.progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <button className="w-full py-2 bg-[#211a11] hover:bg-[#2d2418] text-amber-300 border border-[#4a3922] rounded-xl text-xs font-mono font-bold transition flex items-center justify-center gap-2 cursor-pointer">
                <span>+ NEW MISSION</span>
              </button>
            </div>

            {/* 2. RUNTIME (Centerpiece Col 4-8) */}
            <div className="lg:col-span-5 bg-[#14100c] rounded-2xl border-2 border-[#4a3922] p-5 space-y-5 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#2d2417] pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-emerald-400" />
                  <h2 className="font-serif font-bold text-base text-[#f0e2c8] tracking-wide">
                    RUNTIME & EXECUTION ENGINE
                  </h2>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ACTIVE
                </span>
              </div>

              {/* Central Michelangelo Medallion Artwork */}
              <div className="relative flex flex-col items-center justify-center py-4 bg-gradient-to-b from-[#100d0a] to-[#1a140d] rounded-2xl border border-[#3d301c] shadow-inner">
                <div className="w-28 h-28 rounded-full border-4 border-[#8c6d3b] p-1.5 shadow-[0_0_30px_rgba(140,109,59,0.3)] bg-[#17130e] relative mb-3">
                  <img
                    src={architectModeImg}
                    alt="MA Central Medallion"
                    className="w-full h-full rounded-full object-cover"
                  />
                  <div className="absolute inset-0 rounded-full border-2 border-amber-400/40 animate-ping opacity-25" />
                </div>

                <span className="text-[10px] font-mono text-[#8c744c] uppercase font-bold tracking-widest">
                  Mission 01
                </span>
                <h3 className="text-base font-serif font-bold text-[#f0e2c8] text-center px-4">
                  {selectedMission.title}
                </h3>

                {/* Metrics Stats Line */}
                <div className="flex items-center gap-6 mt-3 font-mono text-xs">
                  <div>
                    <span className="text-[9px] text-[#7a6745] block">ELAPSED</span>
                    <span className="font-bold text-amber-300">{formatElapsed(timerSeconds)}</span>
                  </div>
                  <div className="h-6 w-[1px] bg-[#3d301c]" />
                  <div>
                    <span className="text-[9px] text-[#7a6745] block">TOKENS</span>
                    <span className="font-bold text-[#f0e2c8]">{(tokensCount / 1000000).toFixed(2)}M</span>
                  </div>
                  <div className="h-6 w-[1px] bg-[#3d301c]" />
                  <div>
                    <span className="text-[9px] text-[#7a6745] block">EST. COST</span>
                    <span className="font-bold text-emerald-400">$0.0321</span>
                  </div>
                </div>

                {/* Step Description & Progress */}
                <div className="w-full px-6 mt-4 space-y-1 text-center font-mono text-xs">
                  <span className="text-[10px] text-[#8c744c] block">CURRENT STEP:</span>
                  <p className="text-[11px] text-[#d6c4a5] italic">
                    Synthesizing market landscape and key competitor positioning matrix...
                  </p>
                  <div className="w-full h-2 bg-[#0d0b08] rounded-full overflow-hidden border border-[#3d301c] mt-2">
                    <div className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-emerald-400 w-[73%]" />
                  </div>
                  <span className="text-[10px] text-amber-400 font-bold block text-right">73%</span>
                </div>
              </div>

              {/* Execution Pipeline Steps Indicator */}
              <div className="grid grid-cols-7 gap-1 font-mono text-[9px] text-center">
                {[
                  { name: 'INTENT', done: true },
                  { name: 'PLAN', done: true },
                  { name: 'RESEARCH', done: true },
                  { name: 'ANALYZE', active: true },
                  { name: 'SYNTHESIZE', pending: true },
                  { name: 'VERIFY', pending: true },
                  { name: 'DELIVER', pending: true },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    className={`p-1.5 rounded border ${
                      s.active
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold shadow-md animate-pulse'
                        : s.done
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : 'bg-[#0e0c0a] border-[#221a10] text-[#5e4f35]'
                    }`}
                  >
                    <span>{s.name}</span>
                  </div>
                ))}
              </div>

              {/* Context / Depth / Toolchain Grid */}
              <div className="grid grid-cols-4 gap-2 text-center font-mono text-[10px] bg-[#0d0a08] p-2.5 rounded-xl border border-[#2d2417]">
                <div>
                  <span className="text-[#7a6745] block">CONTEXT</span>
                  <span className="font-bold text-amber-300">128K</span>
                </div>
                <div>
                  <span className="text-[#7a6745] block">REASONING</span>
                  <span className="font-bold text-sky-300">HIGH</span>
                </div>
                <div>
                  <span className="text-[#7a6745] block">TOOLCHAIN</span>
                  <span className="font-bold text-emerald-400">7 / 12</span>
                </div>
                <div>
                  <span className="text-[#7a6745] block">CONFIDENCE</span>
                  <span className="font-bold text-amber-200">92%</span>
                </div>
              </div>
            </div>

            {/* 3. AGENT TREE & APPROVALS (Col 9-12) */}
            <div className="lg:col-span-4 space-y-6">
              {/* AGENT TREE BOX */}
              <div className="bg-[#14100c] rounded-2xl border-2 border-[#3d301c] p-4 space-y-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-[#2d2417] pb-2">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-amber-400" />
                    <h2 className="font-serif font-bold text-base text-[#f0e2c8]">AGENT TREE</h2>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                    12 AGENTS
                  </span>
                </div>

                {/* Subagents List with glowing connectors */}
                <div className="space-y-2 font-mono text-xs">
                  <div className="p-2 bg-[#1f1810] rounded-xl border border-amber-500/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <strong className="text-amber-200 font-serif">Michael Angelo</strong>
                      <span className="text-[9px] text-[#8c744c]">(Orchestrator)</span>
                    </div>
                    <span className="text-[9px] text-emerald-400 font-bold">ACTIVE</span>
                  </div>

                  <div className="pl-4 space-y-1.5 border-l-2 border-[#3d301c] ml-3">
                    {AGENTS.map((agent) => (
                      <div
                        key={agent.id}
                        className="p-2 bg-[#16120d] rounded-lg border border-[#2a2215] flex items-center justify-between hover:border-[#5a4628] transition"
                      >
                        <div>
                          <span className="text-xs font-serif text-[#f0e2c8] font-bold block">{agent.name}</span>
                          <span className="text-[9px] text-[#7a6745]">{agent.role}</span>
                        </div>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* APPROVALS BOX */}
              <div className="bg-[#14100c] rounded-2xl border-2 border-[#3d301c] p-4 space-y-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-[#2d2417] pb-2">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-amber-400" />
                    <h2 className="font-serif font-bold text-base text-[#f0e2c8]">APPROVALS</h2>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                    2 PENDING
                  </span>
                </div>

                <div className="space-y-2 font-mono text-xs">
                  {/* Gate 1 */}
                  <div className="p-3 bg-[#18130e] rounded-xl border border-amber-500/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <strong className="text-amber-200 font-serif text-xs">Strategic Recommendation</strong>
                      <span className="text-[9px] px-1.5 py-0.5 bg-red-500/20 text-red-300 border border-red-500/40 font-bold">
                        RISK: HIGH
                      </span>
                    </div>
                    <p className="text-[10px] text-[#a69272]">
                      Go-to-Market strategy recommendation detected. Requires executive authorization.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleApproveGate('gate1')}
                        className="flex-1 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-[10px] cursor-pointer transition shadow"
                      >
                        {approvalStatus.gate1 === 'APPROVED' ? 'ZATWIERDZONE ✓' : 'REVIEW & APPROVE'}
                      </button>
                    </div>
                  </div>

                  {/* Gate 2 */}
                  <div className="p-3 bg-[#18130e] rounded-xl border border-[#3d301c] space-y-2">
                    <div className="flex items-center justify-between">
                      <strong className="text-[#f0e2c8] font-serif text-xs">External Communication</strong>
                      <span className="text-[9px] px-1.5 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                        RISK: MEDIUM
                      </span>
                    </div>
                    <p className="text-[10px] text-[#a69272]">
                      Client Brief & Legal summary ready for external publication.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleApproveGate('gate2')}
                        className="flex-1 py-1.5 bg-[#2a2216] hover:bg-[#3a2f20] text-amber-300 border border-[#5a4628] rounded-lg text-[10px] cursor-pointer transition"
                      >
                        {approvalStatus.gate2 === 'APPROVED' ? 'ZATWIERDZONE ✓' : 'REVIEW & APPROVE'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* LOWER BENTO ROW: EVIDENCE PROOF BUNDLE | MODEL FABRIC | TOOLS | ACTIVITY LOG */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 4. EVIDENCE / PROOF BUNDLE (Col 1-3) */}
            <div className="lg:col-span-3 bg-[#14100c] rounded-2xl border-2 border-[#3d301c] p-4 space-y-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#2d2417] pb-2">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-amber-400" />
                  <h2 className="font-serif font-bold text-base text-[#f0e2c8]">PROOF BUNDLE</h2>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                  8 ARTIFACTS
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                {[
                  { name: 'MARKET_REPORT.pdf', size: '1.2 MB', type: 'PDF' },
                  { name: 'COMPETITOR_MATRIX.xlsx', size: '842 KB', type: 'XLSX' },
                  { name: 'SOURCES.md', size: '124 KB', type: 'MD' },
                  { name: 'CHART_INSIGHTS.png', size: '1.1 MB', type: 'PNG' },
                ].map((art, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-[#18130e] rounded-xl border border-[#2d2417] space-y-1 hover:border-amber-500/50 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-400">{art.type}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <strong className="block font-serif text-[11px] text-[#f0e2c8] truncate">{art.name}</strong>
                    <span className="text-[9px] text-[#7a6745] block">{art.size}</span>
                  </div>
                ))}
              </div>

              <button className="w-full py-2 bg-[#1f1810] hover:bg-[#2a2116] text-amber-300 border border-[#4a3922] rounded-xl text-xs font-mono font-bold transition">
                VIEW ALL ARTIFACTS &rarr;
              </button>
            </div>

            {/* 5. MODEL FABRIC (Col 4-6) */}
            <div className="lg:col-span-3 bg-[#14100c] rounded-2xl border-2 border-[#3d301c] p-4 space-y-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#2d2417] pb-2">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-amber-400" />
                  <h2 className="font-serif font-bold text-base text-[#f0e2c8]">MODEL FABRIC</h2>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                  5 MODELS
                </span>
              </div>

              <div className="space-y-2 font-mono text-xs">
                {[
                  { name: 'CLAUDE 3.5 SONNET', provider: 'Anthropic', status: 'ACTIVE 🟢' },
                  { name: 'GPT-4o', provider: 'OpenAI', status: 'ACTIVE 🟢' },
                  { name: 'GEMINI 1.5 PRO', provider: 'Google AI', status: 'STANDBY 🟡' },
                  { name: 'MISTRAL LARGE 2', provider: 'Mistral AI', status: 'STANDBY 🟡' },
                  { name: 'TITAN EMBEDDINGS', provider: 'AWS / Atlas', status: 'ACTIVE 🟢' },
                ].map((mod, idx) => (
                  <div
                    key={idx}
                    className="p-2 bg-[#18130e] rounded-xl border border-[#2d2417] flex items-center justify-between"
                  >
                    <div>
                      <strong className="font-serif text-xs text-[#f0e2c8] block">{mod.name}</strong>
                      <span className="text-[9px] text-[#7a6745]">{mod.provider}</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400">{mod.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. TOOLS (Col 7-9) */}
            <div className="lg:col-span-3 bg-[#14100c] rounded-2xl border-2 border-[#3d301c] p-4 space-y-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#2d2417] pb-2">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-amber-400" />
                  <h2 className="font-serif font-bold text-base text-[#f0e2c8]">TOOLS & SKILLS</h2>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                  9 ACTIVE
                </span>
              </div>

              <div className="space-y-2 font-mono text-xs">
                {[
                  { name: 'Web Search', engine: 'Tavily API', status: 'ACTIVE' },
                  { name: 'Vector Search', engine: 'Pinecone / SQLite', status: 'ACTIVE' },
                  { name: 'Code Interpreter', engine: 'Python Sandbox', status: 'ACTIVE' },
                  { name: 'Data Analyzer', engine: 'Pandas Engine', status: 'ACTIVE' },
                  { name: 'Browser', engine: 'Playwright (1 FPS)', status: 'STANDBY' },
                ].map((tool, idx) => (
                  <div
                    key={idx}
                    className="p-2 bg-[#18130e] rounded-xl border border-[#2d2417] flex items-center justify-between"
                  >
                    <div>
                      <strong className="font-serif text-xs text-[#f0e2c8] block">{tool.name}</strong>
                      <span className="text-[9px] text-[#7a6745]">{tool.engine}</span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />
                  </div>
                ))}
              </div>
            </div>

            {/* 7. ACTIVITY LOG (Col 10-12) */}
            <div className="lg:col-span-3 bg-[#14100c] rounded-2xl border-2 border-[#3d301c] p-4 space-y-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#2d2417] pb-2">
                <div className="flex items-center gap-2">
                  <FileCode2 className="w-5 h-5 text-amber-400" />
                  <h2 className="font-serif font-bold text-base text-[#f0e2c8]">ACTIVITY LOG</h2>
                </div>
                <span className="text-[10px] font-mono text-[#8c744c]">REAL-TIME STREAM</span>
              </div>

              <div className="space-y-2 font-mono text-[10px] max-h-[190px] overflow-y-auto pr-1">
                {logs.map((log, idx) => (
                  <div
                    key={idx}
                    className="p-1.5 bg-[#0e0c0a] rounded border border-[#221a10] flex items-start gap-2"
                  >
                    <span className="text-[#8c744c] shrink-0">{log.time}</span>
                    <span className="text-[#d6c4a5] leading-tight">{log.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* BOTTOM LATIN ENGRAVING FOOTER BAR */}
      <footer className="relative z-10 bg-[#0c0a08] border-t-2 border-[#3a2e1d] p-3 text-center font-serif text-xs tracking-widest text-[#a68c5b] flex items-center justify-between px-6">
        <span>SAPIENTIA • INGENIUM • OPERATIO • VERITAS</span>
        <span className="font-mono text-[10px] text-[#635235]">MICHAEL ANGELO OS v0.4 • ALL SYSTEMS NOMINAL</span>
      </footer>
    </div>
  );
};
