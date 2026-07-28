import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  FileText,
  Folder,
  Hash,
  Link,
  Save,
  Download,
  Share2,
  Sparkles,
  RefreshCw,
  Search,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Terminal,
  Clock,
  Layers,
  Database,
  Calendar,
  Filter,
  Eye,
  Edit3,
  X,
  History,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export interface ObsidianNote {
  id: string;
  path: string;
  title: string;
  content: string;
  updatedAt: string;
  backlinks: string[];
  tags: string[];
}

export interface MemoryEntry {
  id: string;
  date: string;
  time: string;
  category: 'KERNEL' | 'MISSION' | 'ARENA' | 'SECURITY' | 'SYSTEM';
  summary: string;
  rawText: string;
  tags: string[];
}

const INITIAL_MEMORIES_ENTRIES: MemoryEntry[] = [
  {
    id: 'mem-1',
    date: '2026-07-25',
    time: '15:30:12',
    category: 'KERNEL',
    summary: 'Niezmienniki Architektury i Standardy Dyrektora Michael',
    rawText: 'Michael-Kernel: Dyrektor musi zawsze weryfikować dowód kserograficzny APR przed akceptacją misji.',
    tags: ['#pamięć', '#kernel', '#architektura'],
  },
  {
    id: 'mem-2',
    date: '2026-07-25',
    time: '14:15:00',
    category: 'SECURITY',
    summary: 'Weryfikacja Podpisów ZK-Pinocchio Ed25519',
    rawText: 'Wszystkie transakcje na ledgerze WAL są podpisywane kluczem Ed25519 oraz rejestrowane w bazowym SQLite WAL.',
    tags: ['#zkproof', '#security', '#ed25519'],
  },
  {
    id: 'mem-3',
    date: '2026-07-24',
    time: '18:45:22',
    category: 'MISSION',
    summary: 'Misja #001: Pomyślna weryfikacja schematu bazodanowego',
    rawText: 'Przeprowadzono analizę poprawności struktury tablic oraz spójności kluczy. Wygenerowano dowód ZK-Proof w 14ms.',
    tags: ['#misja', '#sqlite', '#dowody'],
  },
  {
    id: 'mem-4',
    date: '2026-07-24',
    time: '12:10:05',
    category: 'ARENA',
    summary: 'Wstępne testy Pojedynków Areny ELO',
    rawText: 'Stoczono pojedynki w lidze z cyber_da_vinci i hermes_scout_master. Zdobyto +35 punktów ELO w rankingu.',
    tags: ['#arena', '#elo', '#liga'],
  },
  {
    id: 'mem-5',
    date: '2026-07-23',
    time: '09:00:00',
    category: 'SYSTEM',
    summary: 'Harakiri Self-Heal Protocol Execution',
    rawText: 'Przetestowano czyszczenie bufora pamięci w przypadku wykrycia dryfu logiki lub błędu wykonania.',
    tags: ['#harakiri', '#selfheal', '#system'],
  },
];

const INITIAL_NOTES: ObsidianNote[] = [
  {
    id: 'memories-md',
    path: 'memories.md',
    title: '🧠 memories.md (Główna Pamięć Agenta)',
    content: `# memories.md — Długoterminowa Pamięć i Niezmienniki Agenta Michael

> Sync Status: ONLINE | Ostatnia aktualizacja: ${new Date().toLocaleTimeString()}
> Łącze: Local Obsidian Vault Sync Bridge v2.4

---

## 1. Niezmienniki Architektury i Standardy
- [[Michael-Kernel]]: Dyrektor musi zawsze weryfikować dowód kserograficzny APR przed akceptacją misji.
- [[ZK-Pinocchio]]: Wszystkie transakcje na ledgerze WAL są podpisywane kluczem Ed25519.
- [[Obsidian-Vault]]: Dziennik zdefiniowany w lokalnym skarbu Obsidian synchronicznie zapisuje każdy raport i zadanie.

---

## 2. Rejestr Misji i Wyników (Wspomnienia)
- **Misja #001**: Pomyślna weryfikacja schematu bazodanowego. Wygenerowano dowód ZK-Proof w 14ms.
- **Wstępne testy Areny ELO**: Stoczono pojedynki w lidze z [[cyber_da_vinci]] i [[hermes_scout_master]].
- **Harakiri Self-Heal Protocol**: Przetestowano czyszczenie bufora pamięci w przypadku wykrycia dryfu logiki.

---

## 3. Zgromadzone Klucze i Dowody
\`\`\`json
{
  "agent_id": "michael-01",
  "memory_hash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  "obsidian_path": "/Users/operator/Obsidian/AtelierLive/memories.md"
}
\`\`\`
`,
    updatedAt: 'Przed chwilą',
    backlinks: ['Task-001', 'Agent-Michael', 'ZK-Pinocchio'],
    tags: ['#pamięć', '#kernel', '#obsidian', '#synchro'],
  },
  {
    id: 'task-001-md',
    path: 'tasks/mission_001.md',
    title: 'tasks/mission_001.md',
    content: `# Raport Zadania: Weryfikacja Niezmienników

- **Status**: COMPLETED
- **Przypisany Agent**: [[Agent-Michael]]
- **Powiązana Pamięć**: [[memories.md]]

### Szczegóły Wykonania:
Przeprowadzono analizę poprawności struktury tablic oraz spójności kluczy w bazie SQLite. Brak wykrytych anomalii. Dowód dodany do ledgeru WAL.`,
    updatedAt: '12 min temu',
    backlinks: ['memories.md'],
    tags: ['#misja', '#raport'],
  },
  {
    id: 'agent-michael-md',
    path: 'agents/michael_core.md',
    title: 'agents/michael_core.md',
    content: `# Profil Agenta: Michael Angelo Kernel

- **Rola**: Dyrektor / Główny Weryfikator
- **Status Mood**: SANITY (Spokój)
- **Obsidian Sync**: Połączono z [[memories.md]]

Niezmiennik: Zawsze dbać o spójność danych oraz rejestrować każdy wykonany krok w lokalnej bazie notatek Obsidian.`,
    updatedAt: '1 godz. temu',
    backlinks: ['memories.md', 'tasks/mission_001.md'],
    tags: ['#agent', '#dyrektor'],
  },
];

export const LocalObsidianVault: React.FC = () => {
  const { t } = useLanguage();
  const [notes, setNotes] = useState<ObsidianNote[]>(INITIAL_NOTES);
  const [memories, setMemories] = useState<MemoryEntry[]>(INITIAL_MEMORIES_ENTRIES);
  const [selectedNoteId, setSelectedNoteId] = useState<string>('memories-md');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Historical Memory Search State
  const [memoryKeyword, setMemoryKeyword] = useState('');
  const [selectedDateFilter, setSelectedDateFilter] = useState<'ALL' | 'TODAY' | 'YESTERDAY' | 'JULY_2026'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'PARSED_SEARCH' | 'RAW_MARKDOWN'>('PARSED_SEARCH');

  const [newLogText, setNewLogText] = useState('');
  const [syncedStatus, setSyncedStatus] = useState<string>('Zsynchronizowano z lokalnym plikiem memories.md');

  const selectedNote = notes.find((n) => n.id === selectedNoteId) || notes[0];

  const handleSaveNote = (updatedContent: string) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === selectedNote.id
          ? { ...n, content: updatedContent, updatedAt: 'Przed chwilą' }
          : n
      )
    );
    setSyncedStatus('Zapisano i zsynchronizowano z dyskiem lokalnym Obsidian (~/Obsidian/AtelierLive/)');
    setTimeout(() => {
      setSyncedStatus('Zsynchronizowano z lokalnym plikiem memories.md');
    }, 3000);
  };

  const handleAppendToMemory = () => {
    if (!newLogText.trim()) return;
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = now.toLocaleTimeString();

    const newEntry: MemoryEntry = {
      id: `mem-${Date.now()}`,
      date: dateStr,
      time: timeStr,
      category: 'SYSTEM',
      summary: newLogText.length > 50 ? newLogText.substring(0, 50) + '...' : newLogText,
      rawText: newLogText,
      tags: ['#pamięć', '#manual'],
    };

    setMemories((prev) => [newEntry, ...prev]);

    const formattedAppend = `\n- **[${dateStr} ${timeStr}] System Log**: ${newLogText} (Backlink: [[memories.md]])`;

    setNotes((prev) =>
      prev.map((n) =>
        n.id === 'memories-md'
          ? {
              ...n,
              content: n.content + formattedAppend,
              updatedAt: 'Przed chwilą',
            }
          : n
      )
    );
    setNewLogText('');
    setSyncedStatus('Nowa wpis został dodany do memories.md & zindexowany w historii!');
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Filter Memories Entries by Keyword, Date, and Category
  const filteredMemories = memories.filter((mem) => {
    const matchesKeyword =
      !memoryKeyword ||
      mem.summary.toLowerCase().includes(memoryKeyword.toLowerCase()) ||
      mem.rawText.toLowerCase().includes(memoryKeyword.toLowerCase()) ||
      mem.tags.some((t) => t.toLowerCase().includes(memoryKeyword.toLowerCase()));

    const matchesCategory = selectedCategory === 'ALL' || mem.category === selectedCategory;

    let matchesDate = true;
    if (selectedDateFilter === 'TODAY') {
      matchesDate = mem.date === '2026-07-25';
    } else if (selectedDateFilter === 'YESTERDAY') {
      matchesDate = mem.date === '2026-07-24';
    } else if (selectedDateFilter === 'JULY_2026') {
      matchesDate = mem.date.startsWith('2026-07');
    }

    return matchesKeyword && matchesCategory && matchesDate;
  });

  return (
    <div className="space-y-6 font-mono text-xs text-[#e2d5bc] bg-[#0d0c0a] p-5 rounded-2xl border-4 border-[#3a2e1d] shadow-[0_0_50px_rgba(0,0,0,0.9)] relative animate-fadeIn selection:bg-amber-800 selection:text-amber-100">
      {/* Background Ornament Texture overlay */}
      <div className="absolute inset-0 bg-[radial-[#2a1f10_1px,transparent_1px])] [background-size:16px_16px] opacity-20 pointer-events-none" />

      {/* Top Banner Header */}
      <div className="bg-[#14100c] border-2 border-[#4a3922] p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-xl relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#4a3a22] to-[#120f0a] border-2 border-[#8c6d3b] flex items-center justify-center text-amber-300 shadow-[0_0_15px_rgba(140,109,59,0.3)]">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-serif font-bold text-[#f0e2c8]">
                Lokalny Vault Obsidian & Skarbiec Pamięci (memories.md)
              </h2>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-bold flex items-center gap-1 font-mono">
                <ShieldCheck className="w-3 h-3" /> LIVE OBSIDIAN SYNC
              </span>
            </div>
            <p className="text-xs text-[#a69272]">
              Każde wykonane zadanie, raport oraz notatka są automatycznie indeksowane w pliku <code className="text-amber-300 bg-[#0a0806] px-1.5 py-0.5 rounded border border-[#3a2e1d]">memories.md</code> powiązanym z pamięcią agenta.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px]">
          <span className="text-emerald-400 font-bold bg-[#0b0a08] px-3.5 py-2 rounded-xl border border-emerald-500/40 flex items-center gap-2 shadow-inner">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>{syncedStatus}</span>
          </span>
        </div>
      </div>

      {/* Main Grid: File Tree Sidebar + Markdown Canvas Editor / Memory Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Col 1: Obsidian File Tree */}
        <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-200 font-serif font-bold text-xs flex items-center gap-1.5">
              <Folder className="w-4 h-4 text-amber-400" />
              <span>Pliki Vault Obsidian</span>
            </span>
            <span className="text-[10px] text-slate-400">{notes.length} notatek</span>
          </div>

          {/* Search Field */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Szukaj notatek / tagów..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-[11px] text-slate-200 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* File List */}
          <div className="space-y-1.5 max-h-[380px] overflow-y-auto">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => setSelectedNoteId(note.id)}
                className={`p-2.5 rounded-xl border transition cursor-pointer space-y-1 ${
                  selectedNoteId === note.id
                    ? 'bg-amber-500/15 border-amber-500 text-slate-100 font-bold shadow-md'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono truncate flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{note.path}</span>
                  </span>
                </div>

                <div className="flex items-center justify-between text-[9px] text-slate-500">
                  <span>Mod: {note.updatedAt}</span>
                  <div className="flex gap-1">
                    {note.tags.map((t) => (
                      <span key={t} className="text-amber-400/80">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Append Quick Note to memories.md Box */}
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <label className="text-[10px] font-bold text-amber-300 block">
              + Szybki Zapis do memories.md:
            </label>
            <textarea
              rows={2}
              value={newLogText}
              onChange={(e) => setNewLogText(e.target.value)}
              placeholder="Wpisz notatkę lub obserwację z misji..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-[10px] text-slate-200 focus:outline-none focus:border-amber-500"
            />
            <button
              onClick={handleAppendToMemory}
              disabled={!newLogText.trim()}
              className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg cursor-pointer text-xs flex items-center justify-center gap-1.5 transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Dopisz do Pamięci (memories.md)</span>
            </button>
          </div>
        </div>

        {/* Col 2 & 3: Obsidian Markdown Live Canvas / Memories Historical Search Engine */}
        <div className="lg:col-span-3 bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            {/* Header Controls for Selected Note */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-400" />
                <span className="font-serif font-bold text-sm text-slate-100">{selectedNote.path}</span>
                <span className="text-[10px] text-slate-500">({selectedNote.title})</span>
              </div>

              <div className="flex items-center gap-2">
                {/* View Mode Toggle: Parsed Search Explorer vs Raw Editor */}
                <div className="flex bg-slate-950 border border-slate-800 rounded-lg p-0.5 text-[10px] font-mono">
                  <button
                    onClick={() => setViewMode('PARSED_SEARCH')}
                    className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${
                      viewMode === 'PARSED_SEARCH'
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Search className="w-3 h-3" />
                    <span>Przeszukiwanie Pamięci</span>
                  </button>

                  <button
                    onClick={() => setViewMode('RAW_MARKDOWN')}
                    className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${
                      viewMode === 'RAW_MARKDOWN'
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>Edytor Markdown</span>
                  </button>
                </div>

                <button
                  onClick={() => handleSaveNote(selectedNote.content)}
                  className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg cursor-pointer text-xs flex items-center gap-1 transition"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Zapisz Plik</span>
                </button>
              </div>
            </div>

            {/* Backlinks & Tags Ribbon */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-[10px]">
              <div className="flex items-center gap-2">
                <Link className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-slate-400 font-bold">Wikilinki & Backlinks:</span>
                {selectedNote.backlinks.map((link) => (
                  <span key={link} className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    [[{link}]]
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1 text-amber-400">
                {selectedNote.tags.map((tg) => (
                  <span key={tg}>{tg}</span>
                ))}
              </div>
            </div>

            {/* DEDICATED MEMORIES HISTORICAL SEARCH BAR & FILTERS */}
            {viewMode === 'PARSED_SEARCH' ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-amber-300 font-bold text-xs flex items-center gap-1.5">
                      <History className="w-4 h-4" />
                      <span>Silnik Przeszukiwania Pamięci Agenta (memories.md)</span>
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Znaleziono: <strong className="text-amber-400">{filteredMemories.length}</strong> / {memories.length} wpisów
                    </span>
                  </div>

                  {/* Filter Controls Bar */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Keyword Input */}
                    <div className="relative sm:col-span-1">
                      <Search className="w-3.5 h-3.5 text-amber-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        value={memoryKeyword}
                        onChange={(e) => setMemoryKeyword(e.target.value)}
                        placeholder="Filtruj po słowie kluczowym (np. ZK-Proof, Arena)..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-8 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                      />
                      {memoryKeyword && (
                        <button
                          onClick={() => setMemoryKeyword('')}
                          className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-200"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Date Presets Selector */}
                    <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1">
                      <Calendar className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <select
                        value={selectedDateFilter}
                        onChange={(e: any) => setSelectedDateFilter(e.target.value)}
                        className="bg-transparent text-slate-200 text-xs focus:outline-none cursor-pointer font-bold w-full"
                      >
                        <option value="ALL" className="bg-slate-900">Wszystkie Daty</option>
                        <option value="TODAY" className="bg-slate-900">Dzisiaj (2026-07-25)</option>
                        <option value="YESTERDAY" className="bg-slate-900">Wczoraj (2026-07-24)</option>
                        <option value="JULY_2026" className="bg-slate-900">Cały Lipiec 2026</option>
                      </select>
                    </div>

                    {/* Category Filter */}
                    <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1">
                      <Filter className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="bg-transparent text-slate-200 text-xs focus:outline-none cursor-pointer font-bold w-full"
                      >
                        <option value="ALL" className="bg-slate-900">Wszystkie Kategorie</option>
                        <option value="KERNEL" className="bg-slate-900">KERNEL (Architektura)</option>
                        <option value="SECURITY" className="bg-slate-900">SECURITY (Klucze & ZK)</option>
                        <option value="MISSION" className="bg-slate-900">MISSION (Wykonane Zadania)</option>
                        <option value="ARENA" className="bg-slate-900">ARENA (Pojedynki ELO)</option>
                        <option value="SYSTEM" className="bg-slate-900">SYSTEM (Logi & Harakiri)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Filtered Memories List Output */}
                <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                  {filteredMemories.length === 0 ? (
                    <div className="p-8 text-center bg-slate-950 rounded-xl border border-slate-800 text-slate-500 italic space-y-2">
                      <Search className="w-6 h-6 mx-auto text-slate-600" />
                      <p>Brak wpisów w pamięci odpowiadających kryteriom wyszukiwania.</p>
                      <button
                        onClick={() => {
                          setMemoryKeyword('');
                          setSelectedDateFilter('ALL');
                          setSelectedCategory('ALL');
                        }}
                        className="text-amber-400 underline text-xs cursor-pointer"
                      >
                        Zresetuj filtry
                      </button>
                    </div>
                  ) : (
                    filteredMemories.map((mem) => (
                      <div
                        key={mem.id}
                        className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2 hover:border-amber-500/40 transition"
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                              {mem.category}
                            </span>
                            <span className="text-slate-400 flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-slate-500" /> {mem.date} {mem.time}
                            </span>
                          </div>

                          <div className="flex gap-1">
                            {mem.tags.map((tg) => (
                              <span key={tg} className="text-amber-400/80 bg-slate-900 px-1.5 py-0.5 rounded">
                                {tg}
                              </span>
                            ))}
                          </div>
                        </div>

                        <strong className="text-slate-100 font-serif text-xs block">{mem.summary}</strong>
                        <p className="text-slate-300 text-xs leading-relaxed bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 font-mono">
                          {mem.rawText}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              /* Editable Raw Markdown Area */
              <textarea
                rows={16}
                value={selectedNote.content}
                onChange={(e) => handleSaveNote(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 focus:outline-none focus:border-amber-500/80 leading-relaxed resize-y"
              />
            )}
          </div>

          {/* Sync Metadata Footer */}
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Database className="w-3.5 h-3.5 text-sky-400" />
              Lokalna ścieżka powiązana: <code className="text-amber-300">/ObsidianVault/AtelierLive/{selectedNote.path}</code>
            </span>
            <span className="text-emerald-400 font-bold">Lokalny Obsidian Bridge Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

