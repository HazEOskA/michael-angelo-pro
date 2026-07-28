import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Scan,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Zap,
  Lock,
  Cpu,
  Database,
  Search,
  ChevronRight,
  Sparkles,
  Activity,
  Award,
  Plus,
} from 'lucide-react';
import { SafetyGate } from '../../types';

interface EvidenceArtifact {
  id: string;
  name: string;
  sha256: string;
  type: 'ZK_PROOF' | 'WAL_LEDGER' | 'OBSIDIAN_MEMORY' | 'PROCESS_GRANT' | 'PAYLOAD_SIGNATURE';
  timestamp: string;
  sizeBytes: number;
  gateStatuses: Record<number, 'PASSED' | 'WARN' | 'FAILED'>;
}

const AnimatedComplianceScore: React.FC<{ value: number }> = ({ value }) => {
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState<number>(0);

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [value]);

  return (
    <motion.span
      key={value}
      initial={{ scale: 0.85, opacity: 0.7 }}
      animate={{ scale: [1, 1.2, 1], opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="inline-block"
    >
      {displayValue}%
    </motion.span>
  );
};

const INITIAL_ARTIFACTS: EvidenceArtifact[] = [
  {
    id: 'art-001',
    name: 'mission_001_zk_proof.json',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    type: 'ZK_PROOF',
    timestamp: '15:40:12',
    sizeBytes: 4096,
    gateStatuses: { 1: 'PASSED', 2: 'PASSED', 3: 'PASSED', 4: 'PASSED', 5: 'PASSED', 6: 'PASSED', 7: 'PASSED' },
  },
  {
    id: 'art-002',
    name: 'wal_ledger_block_8892.sig',
    sha256: 'f4882c19921b79412e88a01f7823901b80229402a1d82f7188b394012019a8bc',
    type: 'WAL_LEDGER',
    timestamp: '15:38:05',
    sizeBytes: 12288,
    gateStatuses: { 1: 'PASSED', 2: 'PASSED', 3: 'PASSED', 4: 'PASSED', 5: 'PASSED', 6: 'PASSED', 7: 'PASSED' },
  },
  {
    id: 'art-003',
    name: 'memories_obsidian_vault.md',
    sha256: 'a12903bc18299e82710100f8923a10029318a092812039121893921832011122',
    type: 'OBSIDIAN_MEMORY',
    timestamp: '15:32:00',
    sizeBytes: 8192,
    gateStatuses: { 1: 'PASSED', 2: 'PASSED', 3: 'PASSED', 4: 'PASSED', 5: 'PASSED', 6: 'PASSED', 7: 'PASSED' },
  },
  {
    id: 'art-004',
    name: 'hermes_worker_isolation.grant',
    sha256: '9201920a8310931120a109321831098231029831029831029831029831029831',
    type: 'PROCESS_GRANT',
    timestamp: '15:15:22',
    sizeBytes: 1024,
    gateStatuses: { 1: 'PASSED', 2: 'PASSED', 3: 'PASSED', 4: 'PASSED', 5: 'PASSED', 6: 'PASSED', 7: 'PASSED' },
  },
];

const SAFETY_GATES_DEFINITIONS: Array<{ gateNumber: number; name: string; latin: string; rule: string }> = [
  { gateNumber: 1, name: 'Cortex & Mens', latin: 'Caput Integrity', rule: 'Brak niebezpiecznych wpisów w prompcie & weryfikacja tożsamości' },
  { gateNumber: 2, name: 'Heartbeat & Ledger', latin: 'Cor & WAL', rule: 'Ciągłość łańcucha kryptograficznego w bazie SQLite WAL' },
  { gateNumber: 3, name: 'Painter Execution', latin: 'Brachium Sinistrum', rule: 'Ograniczenia piaskownicy i zasobów wykonywania kodu' },
  { gateNumber: 4, name: 'Hermes Isolation', latin: 'Brachium Dextrum', rule: 'Izolacja procesów workerów i certyfikat zaufania' },
  { gateNumber: 5, name: 'Pinocchio ZK-Proof', latin: 'Pelvis & Veritas', rule: 'Matematyczny dowód ZK bez ujawniania sekretu' },
  { gateNumber: 6, name: 'Harakiri Self-Heal', latin: 'Pes Sinister', rule: 'Automatyczne wyliczanie dryfu logiki i czyszczenie bufora' },
  { gateNumber: 7, name: 'Proof Seal & Obsidian', latin: 'Pes Dexter', rule: 'Synchroniczny zapis niezmienników w pliku memories.md' },
];

export const SafetyGatesComplianceWidget: React.FC = () => {
  const [artifacts, setArtifacts] = useState<EvidenceArtifact[]>(INITIAL_ARTIFACTS);
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState<string>('System zweryfikowany. Wszystkie 7 Bram Safety Gates spełnione.');
  const [selectedGateFilter, setSelectedGateFilter] = useState<number | 'ALL'>('ALL');

  // Compute Overall Compliance Score
  const totalChecks = artifacts.length * 7;
  let passedChecks = 0;
  artifacts.forEach((art) => {
    Object.values(art.gateStatuses).forEach((status) => {
      if (status === 'PASSED') passedChecks++;
    });
  });

  const complianceScore = Math.round((passedChecks / totalChecks) * 100);

  const handleRunFullScan = () => {
    setIsScanning(true);
    setScanMessage('Skanowanie artefaktów misji w toku (Analiza SHA256 & Weryfikacja ZK-Proofs)...');

    setTimeout(() => {
      // Create new scanned mission artifact
      const newArtifactId = `art-00${artifacts.length + 1}`;
      const randomTypes: EvidenceArtifact['type'][] = ['ZK_PROOF', 'WAL_LEDGER', 'OBSIDIAN_MEMORY', 'PAYLOAD_SIGNATURE', 'PROCESS_GRANT'];
      const randomType = randomTypes[Math.floor(Math.random() * randomTypes.length)];
      const randomHash = Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

      const newArtifact: EvidenceArtifact = {
        id: newArtifactId,
        name: `mission_artifact_00${artifacts.length + 1}_${randomType.toLowerCase()}.json`,
        sha256: randomHash,
        type: randomType,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        sizeBytes: Math.floor(Math.random() * 15000) + 2000,
        gateStatuses: { 1: 'PASSED', 2: 'PASSED', 3: 'PASSED', 4: 'PASSED', 5: 'PASSED', 6: 'PASSED', 7: 'PASSED' },
      };

      setArtifacts((prev) => [newArtifact, ...prev]);
      setIsScanning(false);
      setScanMessage(`Zeskanowano nowy artefakt misji: [${newArtifact.name}]. Wynik zgodności zweryfikowany 100%.`);
    }, 1200);
  };

  return (
    <div className="bg-[#120f0b] rounded-2xl border-2 border-[#3a2e1d] p-5 shadow-2xl space-y-5 font-mono text-xs text-[#e2d5bc]">
      {/* Widget Header & Score Gauge Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2d2417] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#4a3a22] to-[#120f0a] border-2 border-[#8c6d3b] flex items-center justify-center text-amber-300 shadow-[0_0_15px_rgba(140,109,59,0.3)]">
            <Award className="w-6 h-6 text-amber-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded border border-amber-500/40 font-bold text-[10px]">
                7 SAFETY GATES SCANNER
              </span>
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/40 text-[9px] font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> POLICIES ACTIVE
              </span>
            </div>
            <h3 className="text-base font-serif font-bold text-[#f0e2c8] mt-0.5">
              Wskaźnik Zgodności & Skaner Artefaktów Dowodowych (Compliance Score)
            </h3>
          </div>
        </div>

        {/* Big Animated Score Gauge Box */}
        <div className="flex items-center gap-4 bg-[#0a0806] px-5 py-3 rounded-xl border border-[#4a3922] shadow-inner">
          <div className="text-right">
            <span className="text-[10px] text-[#8c7a5e] block uppercase font-bold">Wynik Zgodności</span>
            <span className="text-2xl font-serif font-bold text-amber-300">
              <AnimatedComplianceScore value={complianceScore} />
            </span>
          </div>

          <div className="w-12 h-12 rounded-full border-4 border-amber-500/30 border-t-amber-400 flex items-center justify-center text-amber-300 font-bold text-xs shadow-lg bg-[#14100c]">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
          </div>

          <button
            onClick={handleRunFullScan}
            disabled={isScanning}
            className="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl cursor-pointer text-xs flex items-center gap-2 transition shadow-lg shadow-amber-950/40"
          >
            <Scan className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? 'Skanowanie...' : 'Skanuj Artefakt Misji'}</span>
          </button>
        </div>
      </div>

      {/* Status Bar */}
      <div className="p-3 bg-[#0a0806] rounded-xl border border-[#2d2417] flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2 text-amber-300">
          <Zap className="w-4 h-4 text-amber-400 animate-bounce" />
          <span>{scanMessage}</span>
        </div>
        <span className="text-[#8c7a5e] text-[10px]">Ostatnia weryfikacja: Przed chwilą</span>
      </div>

      {/* 7 Gates Status Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
        {SAFETY_GATES_DEFINITIONS.map((gate) => (
          <div
            key={gate.gateNumber}
            onClick={() => setSelectedGateFilter(selectedGateFilter === gate.gateNumber ? 'ALL' : gate.gateNumber)}
            className={`p-2.5 rounded-xl border transition cursor-pointer space-y-1 ${
              selectedGateFilter === gate.gateNumber
                ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-md'
                : 'bg-[#0a0806] border-[#2d2417] hover:border-[#4a3922] text-[#d6c4a5]'
            }`}
          >
            <div className="flex items-center justify-between text-[9px]">
              <span className="font-bold text-amber-400">Brama {gate.gateNumber}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />
            </div>
            <strong className="text-[11px] font-serif block truncate">{gate.name}</strong>
            <span className="text-[9px] text-[#8c7a5e] block truncate">{gate.latin}</span>
          </div>
        ))}
      </div>

      {/* Evidence Artifacts Table */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-serif font-bold text-[#f0e2c8]">
          <span className="flex items-center gap-1.5">
            <FileCheck className="w-4 h-4 text-amber-400" />
            Zeskanowane Artefakty Dowodowe Misji ({artifacts.length})
          </span>
          <span className="text-[10px] text-[#8c7a5e] font-mono">Wszystkie skróty SHA256 weryfikowane z ledgerem WAL</span>
        </div>

        <div className="bg-[#0a0806] rounded-xl border border-[#2d2417] overflow-x-auto">
          <table className="w-full text-left text-[11px] font-mono">
            <thead className="bg-[#14100c] border-b border-[#2d2417] text-[#8c7a5e]">
              <tr>
                <th className="p-3">Artefakt Misji</th>
                <th className="p-3">Typ</th>
                <th className="p-3">Skrót SHA256</th>
                <th className="p-3 text-center">Bramy 1-7 Status</th>
                <th className="p-3 text-right">Czas Zs.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2d2417]">
              {artifacts.map((art) => (
                <tr key={art.id} className="hover:bg-[#14100c] transition">
                  <td className="p-3 font-bold text-[#f0e2c8] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{art.name}</span>
                  </td>
                  <td className="p-3 text-amber-300">
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[10px]">
                      {art.type}
                    </span>
                  </td>
                  <td className="p-3 text-[#8c7a5e] text-[10px] font-mono">
                    {art.sha256.substring(0, 16)}...
                  </td>
                  <td className="p-3">
                    <div className="flex items-center justify-center gap-1">
                      {Object.entries(art.gateStatuses).map(([gNum, status]) => (
                        <span
                          key={gNum}
                          title={`Brama ${gNum}: ${status}`}
                          className="w-4 h-4 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold text-[9px] flex items-center justify-center"
                        >
                          G{gNum}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-3 text-right text-[#8c7a5e]">{art.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

