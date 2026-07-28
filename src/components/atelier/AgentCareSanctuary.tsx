import React, { useState } from 'react';
import {
  Sparkles,
  Palette,
  Ruler,
  Boxes,
  BookOpen,
  ShieldCheck,
  Zap,
  Flame,
  Award,
  Globe,
  Plus,
  RefreshCw,
  Search,
  CheckCircle2,
  Lock,
  Compass,
  Hammer,
  Feather,
  Layers,
  HeartPulse,
} from 'lucide-react';
import { MICHAEL_IMAGES } from '../../data/initialData';

export interface AgentCareProfile {
  id: string;
  name: string;
  role: 'PAINTER' | 'BUILDER' | 'SCOUT' | 'VERIFIER';
  currentForm: string;
  formStage: number; // 1: Novice, 2: Craftsman, 3: Master, 4: Transcendent
  image: string;
  vitality: number; // 0-100
  craftPrecision: number; // 0-100
  harmony: number; // 0-100
  xp: number;
  xpToNextLevel: number;
  equippedSupplies: string[];
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'PAINTER' | 'BUILDER' | 'SCOUT' | 'VERIFIER' | 'UNIVERSAL';
  iconName: string;
  description: string;
  amount: number;
  rarity: 'COMMON' | 'RARE' | 'ALCHEMICAL';
}

export interface DiscoveryRecipe {
  id: string;
  title: string;
  requiredItemIds: string[];
  targetAgentRole: string;
  unlockedFormName: string;
  unlockedFormImage: string;
  discoveredBy: string;
  discoveredAt: string;
  isUnlocked: boolean;
  hint: string;
  effectDescription: string;
}

const INITIAL_AGENTS: AgentCareProfile[] = [
  {
    id: 'agent-painter',
    name: 'Michael Angelo (Malarz Studio)',
    role: 'PAINTER',
    currentForm: 'Adept Pędzla i Szmaragdu',
    formStage: 1,
    image: MICHAEL_IMAGES.PAINTER,
    vitality: 78,
    craftPrecision: 82,
    harmony: 90,
    xp: 340,
    xpToNextLevel: 500,
    equippedSupplies: ['farby-pigmentowe'],
  },
  {
    id: 'agent-builder',
    name: 'Sansovino (Główny Budowniczy)',
    role: 'BUILDER',
    currentForm: 'Czeladnik Kamieniarski',
    formStage: 1,
    image: MICHAEL_IMAGES.ARCHITECT,
    vitality: 85,
    craftPrecision: 75,
    harmony: 88,
    xp: 210,
    xpToNextLevel: 500,
    equippedSupplies: ['linijka-mosiezna'],
  },
  {
    id: 'agent-scout',
    name: 'Hermes Research Scout',
    role: 'SCOUT',
    currentForm: 'Zwiadowca Sieci Hermes',
    formStage: 2,
    image: MICHAEL_IMAGES.IDLE,
    vitality: 92,
    craftPrecision: 94,
    harmony: 85,
    xp: 480,
    xpToNextLevel: 500,
    equippedSupplies: ['lupa-faktograficzna'],
  },
  {
    id: 'agent-verifier',
    name: 'Pinocchio Verifier Guard',
    role: 'VERIFIER',
    currentForm: 'Strażnik Bramy WAL',
    formStage: 2,
    image: MICHAEL_IMAGES.VITRUVIAN,
    vitality: 95,
    craftPrecision: 98,
    harmony: 96,
    xp: 490,
    xpToNextLevel: 500,
    equippedSupplies: ['pieczec-pinokio'],
  },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'farby-pigmentowe',
    name: 'Farby Pigmentowe & Oleje',
    category: 'PAINTER',
    iconName: 'Palette',
    description: 'Naturalne pigmenty z lapis lazuli i ochry. Zwiększają precyzję wizualną i głębię generowanych dzieł.',
    amount: 12,
    rarity: 'COMMON',
  },
  {
    id: 'plotno-lniane',
    name: 'Płótno Lniane Weneckie',
    category: 'PAINTER',
    iconName: 'Layers',
    description: 'Gęsto tkane płótno gruntowane gipsem. Wymagane do utrzymania stabilności wizerunku podczas syntezy.',
    amount: 8,
    rarity: 'RARE',
  },
  {
    id: 'linijka-mosiezna',
    name: 'Linijka Mosiężna Sansovino',
    category: 'BUILDER',
    iconName: 'Ruler',
    description: 'Precyzyjny przyrząd pomiarowy wyznaczający złoty podział i symetrię w kodzie źródłowym.',
    amount: 15,
    rarity: 'COMMON',
  },
  {
    id: 'cement-kwantowy',
    name: 'Cement Kwantowy WAL',
    category: 'BUILDER',
    iconName: 'Boxes',
    description: 'Wiążący materiał konstrukcyjny zapewniający niewrażliwość na transakcyjne wyścigi pamięci.',
    amount: 6,
    rarity: 'ALCHEMICAL',
  },
  {
    id: 'lupa-faktograficzna',
    name: 'Lupa Faktograficzna Hermes',
    category: 'SCOUT',
    iconName: 'Search',
    description: 'Optyczny filtr wychwytujący ukryte cytowania i veritas w rozproszonej sieci WWW.',
    amount: 10,
    rarity: 'COMMON',
  },
  {
    id: 'starozytny-kodeks',
    name: 'Starożytny Kodeks Wiedzy',
    category: 'SCOUT',
    iconName: 'BookOpen',
    description: 'Pergaminy z dawnymi strukturami algorytmicznymi i dowodami matematycznymi.',
    amount: 4,
    rarity: 'RARE',
  },
  {
    id: 'pieczec-pinokio',
    name: 'Pieczęć ZK-Pinokio',
    category: 'VERIFIER',
    iconName: 'ShieldCheck',
    description: 'Szyfrowany stempel zerowej wiedzy. Gwarantuje brak wycieku zmiennych prywatnych.',
    amount: 9,
    rarity: 'ALCHEMICAL',
  },
];

const INITIAL_RECIPES: DiscoveryRecipe[] = [
  {
    id: 'rec-01',
    title: 'Dzieło Da Vinci (Vitruvian Transcendent)',
    requiredItemIds: ['farby-pigmentowe', 'plotno-lniane', 'pieczec-pinokio'],
    targetAgentRole: 'PAINTER',
    unlockedFormName: 'Leonardo Vitruvian Code Master',
    unlockedFormImage: MICHAEL_IMAGES.VITRUVIAN,
    discoveredBy: 'Operator_Krakow_99',
    discoveredAt: '2026-07-24 09:12',
    isUnlocked: true,
    hint: 'Połącz szlachetne pigmenty, płótno weneckie i niezłomną pieczęć bezpieczeństwa...',
    effectDescription: 'Malarz zyskuje absolutną harmonię geometrii kodu i pełną autonomię wizualną.',
  },
  {
    id: 'rec-02',
    title: 'Monolit Tytanowy WAL',
    requiredItemIds: ['linijka-mosiezna', 'cement-kwantowy'],
    targetAgentRole: 'BUILDER',
    unlockedFormName: 'Główny Architekt Sansovino Monolith',
    unlockedFormImage: MICHAEL_IMAGES.ARCHITECT,
    discoveredBy: 'Operator_Gdansk_21',
    discoveredAt: '2026-07-24 10:05',
    isUnlocked: true,
    hint: 'Przyrząd pomiarowy z mosiądzu i niezniszczalne spoiwo kwantowe...',
    effectDescription: 'Budowniczy wznosi bezbłędne struktury w czasie poniżej 50ms.',
  },
  {
    id: 'rec-03',
    title: 'Mędrzec Hermes Trismegistus',
    requiredItemIds: ['starozytny-kodeks', 'lupa-faktograficzna'],
    targetAgentRole: 'SCOUT',
    unlockedFormName: 'Hermes All-Seeing Scout',
    unlockedFormImage: MICHAEL_IMAGES.IDLE,
    discoveredBy: 'Nieodkryte (Czeka na społeczność)',
    discoveredAt: '-',
    isUnlocked: false,
    hint: 'Skieruj optyczną lupę na starożytne pergaminy prawdy naukowej...',
    effectDescription: 'Scout natychmiastowo wyciąga ustrukturyzowane tabele cytowań z 0% halucynacji.',
  },
  {
    id: 'rec-04',
    title: 'Rytuał Oczyszczenia Harakiri',
    requiredItemIds: ['cement-kwantowy', 'pieczec-pinokio'],
    targetAgentRole: 'VERIFIER',
    unlockedFormName: 'Harakiri Isolation Guardian',
    unlockedFormImage: MICHAEL_IMAGES.HARAKIRI,
    discoveredBy: 'Nieodkryte (Czeka na społeczność)',
    discoveredAt: '-',
    isUnlocked: false,
    hint: 'Spoiwo izolacyjne połączone z ostatecznym stemplem bezpieczeństwa...',
    effectDescription: 'Natychmiastowe unieszkodliwienie potencjalnych ataków i wyczyszczenie pamięci.',
  },
];

export const AgentCareSanctuary: React.FC = () => {
  const [agents, setAgents] = useState<AgentCareProfile[]>(INITIAL_AGENTS);
  const [selectedAgentId, setSelectedAgentId] = useState<string>('agent-painter');
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [recipes, setRecipes] = useState<DiscoveryRecipe[]>(INITIAL_RECIPES);

  // Alchemical Forge Slots
  const [forgeSlot1, setForgeSlot1] = useState<string | null>(null);
  const [forgeSlot2, setForgeSlot2] = useState<string | null>(null);
  const [forgeSlot3, setForgeSlot3] = useState<string | null>(null);
  const [isTransmuting, setIsTransmuting] = useState(false);
  const [forgeNotice, setForgeNotice] = useState<string | null>(null);

  const selectedAgent = agents.find((a) => a.id === selectedAgentId) || agents[0];

  // Feed/Supply action to nurture agent
  const handleSupplyAgent = (itemId: string) => {
    const item = inventory.find((i) => i.id === itemId);
    if (!item || item.amount <= 0) return;

    // Deduct item
    setInventory((prev) =>
      prev.map((inv) => (inv.id === itemId ? { ...inv, amount: inv.amount - 1 } : inv))
    );

    // Upgrade agent
    setAgents((prev) =>
      prev.map((ag) => {
        if (ag.id !== selectedAgentId) return ag;

        const newXp = ag.xp + 65;
        let newStage = ag.formStage;
        let newForm = ag.currentForm;
        let newImg = ag.image;

        if (newXp >= ag.xpToNextLevel) {
          newStage += 1;
          if (ag.role === 'PAINTER') {
            newForm = 'Mistrz Koloru i Formy (Stage ' + newStage + ')';
            newImg = MICHAEL_IMAGES.PAINTER;
          } else if (ag.role === 'BUILDER') {
            newForm = 'Mistrz Konstrukcji Sansovino (Stage ' + newStage + ')';
            newImg = MICHAEL_IMAGES.ARCHITECT;
          }
        }

        return {
          ...ag,
          vitality: Math.min(100, ag.vitality + 10),
          craftPrecision: Math.min(100, ag.craftPrecision + 8),
          harmony: Math.min(100, ag.harmony + 5),
          xp: newXp % ag.xpToNextLevel,
          formStage: newStage,
          currentForm: newForm,
          image: newImg,
          equippedSupplies: Array.from(new Set([...ag.equippedSupplies, itemId])),
        };
      })
    );

    setForgeNotice(`Przekazano materiał "${item.name}" dla ${selectedAgent.name}! Zwiększono witalność i precyzję.`);
    setTimeout(() => setForgeNotice(null), 3000);
  };

  // Perform Alchemical Transmutation
  const handleTransmute = () => {
    const selectedIds = [forgeSlot1, forgeSlot2, forgeSlot3].filter(Boolean) as string[];
    if (selectedIds.length < 2) {
      setForgeNotice('Wybierz co najmniej 2 materiały do Kuźni Transmutacji!');
      setTimeout(() => setForgeNotice(null), 2500);
      return;
    }

    setIsTransmuting(true);
    setForgeNotice(null);

    setTimeout(() => {
      setIsTransmuting(false);

      // Check if matches any recipe
      const matched = recipes.find((rec) => {
        const req = rec.requiredItemIds;
        return (
          req.length === selectedIds.length &&
          req.every((id) => selectedIds.includes(id))
        );
      });

      if (matched) {
        // Unlock recipe
        setRecipes((prev) =>
          prev.map((r) =>
            r.id === matched.id
              ? {
                  ...r,
                  isUnlocked: true,
                  discoveredBy: 'Twój Zespół (Lokalny Operator)',
                  discoveredAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
                }
              : r
          )
        );

        // Transform Target Agent
        setAgents((prev) =>
          prev.map((ag) => {
            if (ag.role === matched.targetAgentRole) {
              return {
                ...ag,
                currentForm: matched.unlockedFormName,
                formStage: 4,
                image: matched.unlockedFormImage,
                vitality: 100,
                craftPrecision: 100,
                harmony: 100,
              };
            }
            return ag;
          })
        );

        setForgeNotice(`🎉 SUKCES ALCHEMICZNY! Odkryto nową recepturę: "${matched.title}". Agent przybrał formę: ${matched.unlockedFormName}!`);
      } else {
        setForgeNotice('Synteza udana, lecz ta kombinacja nie utworzyła jeszcze znanej stałej formy. Zbieraj doświadczenie społecznościowe!');
      }

      // Reset slots
      setForgeSlot1(null);
      setForgeSlot2(null);
      setForgeSlot3(null);
    }, 1500);
  };

  return (
    <div className="bg-slate-900/90 rounded-2xl border border-amber-500/30 shadow-2xl p-6 space-y-6 font-mono text-xs backdrop-blur-md">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
              OPIEKA & FORMOWANIE AGENTÓW v0.4
            </span>
            <span className="text-slate-400">Ewolucja, Zmienne Formy i Kuźnia Społecznościowa</span>
          </div>
          <h2 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>Świątynia Pielęgnacji & Transmutacji Rzemieślników Atelier</span>
          </h2>
        </div>

        <div className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-right">
            <span className="text-[10px] text-slate-500 block">Odkryte Receptury:</span>
            <strong className="text-amber-400 text-sm">
              {recipes.filter((r) => r.isUnlocked).length} / {recipes.length}
            </strong>
          </div>
          <Award className="w-6 h-6 text-amber-400" />
        </div>
      </div>

      {/* Global Notice Notification */}
      {forgeNotice && (
        <div className="p-3 bg-amber-500/20 border border-amber-500/50 rounded-xl text-amber-200 font-bold flex items-center justify-between animate-fadeIn">
          <span>{forgeNotice}</span>
          <button onClick={() => setForgeNotice(null)} className="text-amber-400 hover:text-white cursor-pointer">
            &times;
          </button>
        </div>
      )}

      {/* Section 1: Agent Selection & Dynamic Form Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Select Agent */}
        <div className="space-y-3">
          <span className="text-slate-400 font-bold block flex items-center gap-1.5">
            <HeartPulse className="w-4 h-4 text-rose-400" /> Wybierz Agenta do Opieki
          </span>

          <div className="space-y-2">
            {agents.map((ag) => (
              <button
                key={ag.id}
                onClick={() => setSelectedAgentId(ag.id)}
                className={`w-full text-left p-3 rounded-xl border transition cursor-pointer flex items-center gap-3 ${
                  selectedAgentId === ag.id
                    ? 'bg-amber-500/10 border-amber-500/60 ring-1 ring-amber-500/30'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <img
                  src={ag.image}
                  alt={ag.name}
                  className="w-11 h-11 rounded-lg object-cover border border-amber-500/40 shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-100 text-xs truncate">{ag.name}</strong>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-bold">
                      Etap {ag.formStage}
                    </span>
                  </div>
                  <span className="text-[10px] text-amber-400 block truncate">{ag.currentForm}</span>
                  <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800 mt-1">
                    <div
                      className="bg-amber-500 h-full transition-all"
                      style={{ width: `${(ag.xp / ag.xpToNextLevel) * 100}%` }}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Center Column: Active Agent Form & Care Metrics */}
        <div className="lg:col-span-2 bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-5">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="relative group shrink-0">
              <img
                src={selectedAgent.image}
                alt={selectedAgent.name}
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-amber-500 shadow-xl"
              />
              <span className="absolute -top-2 -right-2 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 shadow">
                STAGE {selectedAgent.formStage}
              </span>
            </div>

            <div className="flex-1 space-y-2 text-center sm:text-left">
              <div className="space-y-0.5">
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                  ROLA: {selectedAgent.role}
                </span>
                <h3 className="text-lg font-bold text-slate-100 font-serif">{selectedAgent.name}</h3>
                <p className="text-xs text-amber-400 font-bold">Forma: {selectedAgent.currentForm}</p>
              </div>

              {/* Progress Gauges */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block">Witalność</span>
                  <strong className="text-emerald-400 text-sm">{selectedAgent.vitality}%</strong>
                </div>
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block">Precyzja Rzemiosła</span>
                  <strong className="text-sky-400 text-sm">{selectedAgent.craftPrecision}%</strong>
                </div>
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block">Harmonia Umysłu</span>
                  <strong className="text-purple-400 text-sm">{selectedAgent.harmony}%</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Give Supplies Section */}
          <div className="space-y-3 pt-3 border-t border-slate-800">
            <span className="text-slate-300 font-bold block flex items-center gap-1.5">
              <Boxes className="w-4 h-4 text-amber-400" /> Dostępne Materiały i Rzemiosło w Magazynie
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {inventory.map((item) => (
                <div
                  key={item.id}
                  className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-200 text-xs">{item.name}</strong>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-bold">
                        x{item.amount}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-tight">{item.description}</p>
                  </div>

                  <button
                    onClick={() => handleSupplyAgent(item.id)}
                    disabled={item.amount <= 0}
                    className="w-full py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-bold rounded-lg border border-amber-500/40 cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed text-[11px]"
                  >
                    Przekaż Agentowi (+65 XP)
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Kuźnia Transmutacji (Alchemical Synthesis & Secret Discovery) */}
      <div className="bg-slate-950 p-5 rounded-2xl border border-amber-500/40 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="space-y-0.5">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Kuźnia Transmutacji & Alchemia Receptur</span>
            </h3>
            <p className="text-xs text-slate-400">
              Łącz nieoczywiste materiały, aby odkryć potężne sekretne formy agentów. Wyniki trafiają do ogólnego ledgeru społeczności.
            </p>
          </div>
        </div>

        {/* Forge Slots Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { slot: forgeSlot1, setSlot: setForgeSlot1, label: 'Główny Materiał / Pigment' },
            { slot: forgeSlot2, setSlot: setForgeSlot2, label: 'Spoiwo / Przyrząd Pomiarowy' },
            { slot: forgeSlot3, setSlot: setForgeSlot3, label: 'Katalizator / Pieczęć ZK' },
          ].map((item, idx) => {
            const selectedInv = inventory.find((i) => i.id === item.slot);
            return (
              <div
                key={idx}
                className="p-4 bg-slate-900 rounded-xl border-2 border-dashed border-amber-500/30 space-y-2 text-center relative"
              >
                <span className="text-[10px] text-amber-400 font-bold block">{item.label}</span>
                {selectedInv ? (
                  <div className="space-y-1">
                    <strong className="text-slate-100 block text-xs">{selectedInv.name}</strong>
                    <button
                      onClick={() => item.setSlot(null)}
                      className="text-[10px] text-rose-400 hover:underline cursor-pointer"
                    >
                      [ Usuń z Kuźni ]
                    </button>
                  </div>
                ) : (
                  <select
                    onChange={(e) => item.setSlot(e.target.value || null)}
                    className="w-full bg-slate-950 text-slate-300 border border-slate-800 rounded-lg p-2 text-xs outline-none focus:border-amber-500"
                  >
                    <option value="">-- Wybierz Materiał --</option>
                    {inventory.map((inv) => (
                      <option key={inv.id} value={inv.id}>
                        {inv.name} (x{inv.amount})
                      </option>
                    ))}
                  </select>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center pt-2">
          <button
            onClick={handleTransmute}
            disabled={isTransmuting}
            className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-xl border border-amber-300 cursor-pointer flex items-center gap-2 text-sm transition"
          >
            <RefreshCw className={`w-4 h-4 ${isTransmuting ? 'animate-spin' : ''}`} />
            <span>{isTransmuting ? 'TRANSMUTACJA W TOKU...' : 'SYNTEZYSUJ I ODKRYJ RECEPTURĘ'}</span>
          </button>
        </div>
      </div>

      {/* Section 3: Community Discovery Ledger */}
      <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
          <Globe className="w-4 h-4 text-sky-400" />
          <span>Baza Odkrytych Receptur Społecznościowych (Community Recipe Codex)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recipes.map((rec) => (
            <div
              key={rec.id}
              className={`p-4 rounded-xl border transition space-y-3 ${
                rec.isUnlocked
                  ? 'bg-slate-900 border-emerald-500/40'
                  : 'bg-slate-900/40 border-slate-800 opacity-80'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-slate-100 text-xs flex items-center gap-1.5">
                    {rec.isUnlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-500" />
                    )}
                    <span>{rec.title}</span>
                  </h4>
                  <span className="text-[10px] text-amber-400">Rola Agenta: {rec.targetAgentRole}</span>
                </div>
                {rec.isUnlocked ? (
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    ODKRYTE
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-slate-800 text-slate-400">
                    SEKRETNE
                  </span>
                )}
              </div>

              {rec.isUnlocked ? (
                <div className="space-y-1.5 text-[11px] text-slate-300">
                  <p className="text-slate-400 leading-relaxed">{rec.effectDescription}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-800">
                    <span>Odkrywca: {rec.discoveredBy}</span>
                    <span>Data: {rec.discoveredAt}</span>
                  </div>
                </div>
              ) : (
                <div className="p-2.5 bg-slate-950 rounded-lg text-[11px] text-amber-300/80 italic border border-slate-800">
                  Wskazówka: "{rec.hint}"
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
