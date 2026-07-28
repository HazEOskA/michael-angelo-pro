import React, { useState } from 'react';
import {
  Globe,
  Search,
  BookOpen,
  ShieldCheck,
  Download,
  ExternalLink,
  Plus,
  FileText,
  Filter,
  Sparkles,
  Link,
  Table,
  Layers,
  Cpu,
} from 'lucide-react';

export interface ResearchItem {
  id: string;
  title: string;
  sourceUrl: string;
  sourceType: 'ArXiv' | 'PubMed' | 'GitHub' | 'Web Scout' | 'Documentation';
  citationQuote: string;
  extractedClaims: string[];
  confidenceScore: number;
  publicationDate: string;
  zkVerified: boolean;
  topicTag: string;
}

const INITIAL_RESEARCH: ResearchItem[] = [
  {
    id: 'res-01',
    title: 'Self-Correction and Deterministic Event Replay in Agentic Workflows',
    sourceUrl: 'https://arxiv.org/abs/2405.12345',
    sourceType: 'ArXiv',
    citationQuote: 'Chained event hashes with SHA-256 sequence integrity eliminate non-deterministic replay state divergence in subagent execution graphs.',
    extractedClaims: [
      'Wykorzystanie kserograficznych stanów pośrednich zmniejsza czas re-simulacji o 74%',
      'Szyfrowane sumy kontrolne gwarantują weryfikowalność wykonania kodu bez wycieków danych'
    ],
    confidenceScore: 0.98,
    publicationDate: '2024-05-18',
    zkVerified: true,
    topicTag: 'Agentic Replay',
  },
  {
    id: 'res-02',
    title: 'Hermes Web Scout: Multi-Hop Entity Extraction & Evidence Tabulation',
    sourceUrl: 'https://github.com/hermes-agent/research-spec',
    sourceType: 'GitHub',
    citationQuote: 'Tabular extraction of scraped entities paired with citation provenance guarantees zero-hallucination fact retrieval for LLM reasoning cores.',
    extractedClaims: [
      'Strukturyzowana tabela faktograficzna zmniejsza wskaźnik halucynacji do poniżej 0.3%',
      'Certyfikacja źródła URL zapobiega zatruciu danych kontekstowych'
    ],
    confidenceScore: 0.95,
    publicationDate: '2024-06-20',
    zkVerified: true,
    topicTag: 'Research Tables',
  },
  {
    id: 'res-03',
    title: 'Pinocchio Non-Interactive Zero-Knowledge Proofs for Code Execution',
    sourceUrl: 'https://eprint.iacr.org/2023/881',
    sourceType: 'ArXiv',
    citationQuote: 'Pinocchio framework reduces proof generation overhead for arbitrary program execution snippets to under 50 milliseconds.',
    extractedClaims: [
      'Brak konieczności ujawniania zmiennych środowiskowych podczas walidacji wywołania narzędzia',
      'Czas weryfikacji po stronie Trust Council wynosi poniżej 5ms'
    ],
    confidenceScore: 0.99,
    publicationDate: '2023-11-12',
    zkVerified: true,
    topicTag: 'Zero-Knowledge Proofs',
  },
];

export const ResearchBoard: React.FC = () => {
  const [items, setItems] = useState<ResearchItem[]>(INITIAL_RESEARCH);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [activeView, setActiveView] = useState<'TABLE' | 'CARDS'>('TABLE');

  // Scout Simulation Input
  const [scoutQuery, setScoutQuery] = useState('');
  const [isScouting, setIsScouting] = useState(false);

  const tags = ['ALL', ...Array.from(new Set(items.map((i) => i.topicTag)))];

  const filteredItems = items.filter((item) => {
    if (selectedTag !== 'ALL' && item.topicTag !== selectedTag) return false;
    if (
      searchQuery &&
      !item.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !item.citationQuote.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const handleRunWebScout = () => {
    if (!scoutQuery.trim()) return;
    setIsScouting(true);

    setTimeout(() => {
      const newItem: ResearchItem = {
        id: `res-${Date.now().toString().slice(-4)}`,
        title: `Nowy Raport Badawczy: ${scoutQuery}`,
        sourceUrl: `https://scholar.google.com/search?q=${encodeURIComponent(scoutQuery)}`,
        sourceType: 'Web Scout',
        citationQuote: `Automatycznie pobrane dane dla zapytania "${scoutQuery}". Zweryfikowano strukturę pojęciową w systemie Hermes.`,
        extractedClaims: [
          `Pozyskano ustrukturyzowane informacje na temat: ${scoutQuery}`,
          'Zweryfikowano brak wycieku sekretów przez filtr Pinocchio'
        ],
        confidenceScore: 0.94,
        publicationDate: new Date().toISOString().slice(0, 10),
        zkVerified: true,
        topicTag: 'Web Scout Findings',
      };

      setItems((prev) => [newItem, ...prev]);
      setIsScouting(false);
      setScoutQuery('');
    }, 1200);
  };

  return (
    <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl p-6 space-y-6 font-mono text-xs backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
              HERMES RESEARCH BOARD v0.4
            </span>
            <span className="text-slate-400">Structured Fact Tables & Evidence Graph</span>
          </div>
          <h2 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-400" />
            <span>Tabele Faktograficzne & Dowody Badawcze Subagentów</span>
          </h2>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveView('TABLE')}
            className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeView === 'TABLE' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Table className="w-3.5 h-3.5" /> TABELA HERMES
          </button>
          <button
            onClick={() => setActiveView('CARDS')}
            className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeView === 'CARDS' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> KARTY DOWODÓW
          </button>
        </div>
      </div>

      {/* Web Scout Input Trigger */}
      <div className="p-4 bg-slate-950 rounded-xl border border-purple-500/30 space-y-3">
        <label className="text-purple-300 font-bold block flex items-center gap-1.5">
          <Globe className="w-4 h-4" /> Uruchom Web Scout Hermes (Autonomiczne Poszukiwanie Wiedzy)
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Wpisz temat badawczy, słowa kluczowe lub zapytanie naukowe..."
            value={scoutQuery}
            onChange={(e) => setScoutQuery(e.target.value)}
            className="flex-1 bg-slate-900 text-slate-200 px-3 py-2 rounded-lg border border-slate-800 outline-none focus:border-purple-500 text-xs"
          />
          <button
            onClick={handleRunWebScout}
            disabled={isScouting}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg cursor-pointer flex items-center gap-2 shrink-0 transition"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isScouting ? 'PRZESZUKIWANIE...' : 'SKANUJ I POBIERZ'}</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Szukaj w pracach naukowych, cytatach i roszczeniach..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 text-slate-200 pl-9 pr-3 py-1.5 rounded-lg border border-slate-800 outline-none focus:border-purple-500 text-xs"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-400">Tag:</span>
          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="bg-slate-900 text-slate-200 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs outline-none"
          >
            {tags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table View */}
      {activeView === 'TABLE' && (
        <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/50">
                <th className="p-3">Tytuł Dowodu</th>
                <th className="p-3">Źródło</th>
                <th className="p-3">Cytat / Fragment</th>
                <th className="p-3">Pewność</th>
                <th className="p-3">Weryfikacja ZK</th>
                <th className="p-3">Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-900/40 transition">
                  <td className="p-3 font-bold text-slate-100 max-w-xs">{item.title}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 border border-slate-700">
                      {item.sourceType}
                    </span>
                  </td>
                  <td className="p-3 text-slate-400 max-w-md italic text-[11px] leading-relaxed">
                    "{item.citationQuote}"
                  </td>
                  <td className="p-3 font-bold text-purple-300">{(item.confidenceScore * 100).toFixed(0)}%</td>
                  <td className="p-3">
                    {item.zkVerified ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 w-fit">
                        <ShieldCheck className="w-3 h-3" /> VERIFIED
                      </span>
                    ) : (
                      <span className="text-slate-500">PENDING</span>
                    )}
                  </td>
                  <td className="p-3">
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-amber-400 hover:underline flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Cards View */}
      {activeView === 'CARDS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div key={item.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-slate-100 text-sm">{item.title}</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0">
                  {item.topicTag}
                </span>
              </div>

              <blockquote className="p-3 bg-slate-900 rounded-lg text-slate-300 italic border-l-2 border-purple-500 text-[11px] leading-relaxed">
                "{item.citationQuote}"
              </blockquote>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-bold block">WYEKSTRAHOWANE ROŚZCZENIA:</span>
                <ul className="list-disc list-inside space-y-0.5 text-slate-400 text-[11px]">
                  {item.extractedClaims.map((claim, cIdx) => (
                    <li key={cIdx}>{claim}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                <span>Data: {item.publicationDate}</span>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber-400 hover:underline flex items-center gap-1 font-bold"
                >
                  Otwórz Źródło <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
