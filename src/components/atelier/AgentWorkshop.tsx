import React, { useState } from 'react';
import {
  Sparkles,
  Play,
  Sliders,
  Layers,
  Code2,
  Copy,
  Check,
  Zap,
  BarChart2,
  History,
  Download,
  Terminal,
  Cpu,
  ShieldCheck,
  Plus,
  Trash2,
  Share2,
} from 'lucide-react';

interface PromptTemplate {
  id: string;
  name: string;
  version: string;
  systemPrompt: string;
  userTemplate: string;
  model: string;
  temperature: number;
  maxTokens: number;
}

const INITIAL_TEMPLATES: PromptTemplate[] = [
  {
    id: 'tmpl-01',
    name: 'Michael Coordinator Core',
    version: '1.2.0',
    systemPrompt: `Jesteś głównym agentem koordynatorem (Michael Root) w systemie Atelier v0.4.
Twoim celem jest dekompozycja zadań, przydzielanie ich subagentom (Builder, Verifier, Researcher) oraz egzekwowanie weryfikacji ZK-Proof w ledgerze WAL.`,
    userTemplate: `Cel misji: {{mission_goal}}
Zasoby i limity: {{constraints}}
Wykonaj plan dekompozycji.`,
    model: 'gemini-1.5-pro',
    temperature: 0.2,
    maxTokens: 2048,
  },
  {
    id: 'tmpl-02',
    name: 'Hermes Web Scout & Research Evaluator',
    version: '2.0.1',
    systemPrompt: `Jesteś analitykiem wiedzy naukowo-technicznej (Hermes Research Scout).
Pobieraj dane webowe, wyciągaj cytowania, weryfikuj wiarygodność źródeł i zwracaj ustrukturyzowane faktograficzne tabele JSON.`,
    userTemplate: `Zapytanie badawcze: {{research_query}}
Format wyjściowy: Ustrukturyzowana tabela z polami [Tytuł, Cytat, URL, Pewność].`,
    model: 'nvidia-nim-llama3-70b',
    temperature: 0.1,
    maxTokens: 4096,
  },
];

export const AgentWorkshop: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'STUDIO' | 'PIPELINE' | 'BENCHMARK' | 'VERSIONS'>('STUDIO');
  const [templates, setTemplates] = useState<PromptTemplate[]>(INITIAL_TEMPLATES);
  const [selectedTmplId, setSelectedTmplId] = useState<string>('tmpl-01');

  // Active Prompt Form State
  const activeTmpl = templates.find((t) => t.id === selectedTmplId) || templates[0];
  const [systemPrompt, setSystemPrompt] = useState(activeTmpl.systemPrompt);
  const [userTemplate, setUserTemplate] = useState(activeTmpl.userTemplate);
  const [selectedModel, setSelectedModel] = useState(activeTmpl.model);
  const [temperature, setTemperature] = useState(activeTmpl.temperature);
  const [maxTokens, setMaxTokens] = useState(activeTmpl.maxTokens);

  // Playground Execution State
  const [varGoal, setVarGoal] = useState('Implementacja silnika replay.py w klasie AtelierEventStore');
  const [varConstraints, setVarConstraints] = useState('Brak zewnętrznych zależności poza stdlib, czas < 100ms');
  const [isExecuting, setIsExecuting] = useState(false);
  const [outputResult, setOutputResult] = useState<string | null>(null);

  // Pipeline Builder Nodes
  const [pipelineNodes, setPipelineNodes] = useState([
    { id: '1', type: 'Input', label: 'User Request Stream', provider: 'Atelier Ingress' },
    { id: '2', type: 'Retriever', label: 'Vector RAG & WAL Ledger Search', provider: 'Local Memory' },
    { id: '3', type: 'LLM Agent', label: 'Michael Root Reasoning Core', provider: selectedModel },
    { id: '4', type: 'Tool Call', label: 'Sandbox Execution & Diff Generator', provider: 'Docker Isolation' },
    { id: '5', type: 'Guardrail', label: 'Pinocchio Zero-Knowledge Redactor', provider: 'Atelier Vault' },
    { id: '6', type: 'Output', label: 'Validated Response & Hash Chain Commit', provider: 'WAL Ledger' },
  ]);

  const handleRunPlayground = () => {
    setIsExecuting(true);
    setOutputResult(null);

    setTimeout(() => {
      setIsExecuting(false);
      setOutputResult(`[DEKOMPOZYCJA MISJI ACCEPTED]
1. Replikacja struktury ReplayManifest z parametrami hash chain (SHA-256).
2. Konstrukcja kserograficznego stanu agenty-zadania-pliki dla wybranego sekwencera #${Math.floor(Math.random() * 50) + 10}.
3. Wygenerowano dowód APR i zapisano w bezpiecznym ledgerze WAL.
Status: 200 OK | Czas: 184ms | Tokeny: 420 in / 185 out ($0.0004)`);
    }, 1200);
  };

  return (
    <div className="bg-slate-900/90 rounded-2xl border border-amber-500/30 shadow-2xl p-6 space-y-6 font-mono text-xs backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
              PRACOWNIA AGENTÓW v0.4
            </span>
            <span className="text-slate-400">Prompt Studio & Framework Playground</span>
          </div>
          <h2 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>Laboratorium Promptów i Architektury Frameworków</span>
          </h2>
        </div>

        {/* Sub-Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 flex-wrap">
          <button
            onClick={() => setActiveTab('STUDIO')}
            className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'STUDIO' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" /> PROMPT STUDIO
          </button>
          <button
            onClick={() => setActiveTab('PIPELINE')}
            className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'PIPELINE' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> FRAMEWORK BUILDER
          </button>
          <button
            onClick={() => setActiveTab('BENCHMARK')}
            className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'BENCHMARK' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" /> BENCHMARK MATRIX
          </button>
        </div>
      </div>

      {/* Tab 1: Prompt Studio & Playground */}
      {activeTab === 'STUDIO' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Template Selection & Model Config */}
          <div className="space-y-4">
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
              <span className="text-slate-400 font-bold block flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-amber-400" /> Wybierz Szablon Agenta
              </span>

              <div className="space-y-2">
                {templates.map((tmpl) => (
                  <button
                    key={tmpl.id}
                    onClick={() => {
                      setSelectedTmplId(tmpl.id);
                      setSystemPrompt(tmpl.systemPrompt);
                      setUserTemplate(tmpl.userTemplate);
                      setSelectedModel(tmpl.model);
                      setTemperature(tmpl.temperature);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition cursor-pointer space-y-1 ${
                      selectedTmplId === tmpl.id
                        ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/30'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-200">{tmpl.name}</strong>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">
                        v{tmpl.version}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 block truncate">{tmpl.model}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Model & Hyperparameters */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
              <span className="text-slate-400 font-bold block">Silnik & Hiperparametry</span>

              <div className="space-y-2">
                <label className="text-slate-400 text-[11px] block">Dostawca / Model:</label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full bg-slate-900 text-slate-200 border border-slate-800 rounded-lg p-2 outline-none focus:border-amber-500"
                >
                  <option value="gemini-1.5-pro">Google Gemini 1.5 Pro (Standard)</option>
                  <option value="gemini-1.5-flash">Google Gemini 1.5 Flash (Ultra Fast)</option>
                  <option value="nvidia-nim-llama3-70b">NVIDIA NIM: LLaMA 3.3 70B (Free / Nim Endpoint)</option>
                  <option value="openai-gpt4o">OpenAI GPT-4o (Commercial API)</option>
                  <option value="anthropic-claude-35">Anthropic Claude 3.5 Sonnet</option>
                  <option value="local-ollama">Local Ollama Sandbox (darmowy / offline)</option>
                </select>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Temperatura:</span>
                  <strong className="text-amber-400">{temperature}</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Max Tokens:</span>
                  <strong className="text-amber-400">{maxTokens}</strong>
                </div>
                <input
                  type="range"
                  min={256}
                  max={8192}
                  step={256}
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Center & Right Column: Prompt Editors & Playground Execution */}
          <div className="lg:col-span-2 space-y-4">
            {/* System Prompt Editor */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <label className="text-amber-300 font-bold block flex items-center gap-1.5">
                <Code2 className="w-4 h-4" /> System Prompt Persona & Instructions
              </label>
              <textarea
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                rows={4}
                className="w-full bg-slate-900 text-slate-200 p-3 rounded-lg border border-slate-800 outline-none focus:border-amber-500 leading-relaxed font-mono"
              />
            </div>

            {/* User Prompt Template & Variables */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
              <label className="text-slate-300 font-bold block">Szablon Zapytania Użytkownika (z zmiennymi &#123;&#123;var&#125;&#125;)</label>
              <textarea
                value={userTemplate}
                onChange={(e) => setUserTemplate(e.target.value)}
                rows={3}
                className="w-full bg-slate-900 text-slate-200 p-3 rounded-lg border border-slate-800 outline-none focus:border-amber-500 font-mono"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800">
                <div className="space-y-1">
                  <label className="text-slate-400 text-[11px]">Zmienna &#123;&#123;mission_goal&#125;&#125;:</label>
                  <input
                    type="text"
                    value={varGoal}
                    onChange={(e) => setVarGoal(e.target.value)}
                    className="w-full bg-slate-900 text-slate-200 p-2 rounded border border-slate-800 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 text-[11px]">Zmienna &#123;&#123;constraints&#125;&#125;:</label>
                  <input
                    type="text"
                    value={varConstraints}
                    onChange={(e) => setVarConstraints(e.target.value)}
                    className="w-full bg-slate-900 text-slate-200 p-2 rounded border border-slate-800 text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={handleRunPlayground}
                  disabled={isExecuting}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-lg border border-amber-300 cursor-pointer flex items-center gap-2 transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isExecuting ? 'GENEROWANIE DOWODU...' : 'URUCHOM SYMULATOR PROMPTU'}</span>
                </button>

                <span className="text-slate-500 text-[11px]">
                  Zero-cost playground / Free provider endpoint
                </span>
              </div>
            </div>

            {/* Execution Output Panel */}
            {outputResult && (
              <div className="p-4 bg-slate-950 rounded-xl border border-emerald-500/40 space-y-2 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> Wynik Wykonania w Piaskownicy:
                  </span>
                  <span className="text-[10px] text-slate-500">Hash Dowodu: sha256_prompt_test_8841</span>
                </div>
                <pre className="bg-slate-900 p-3 rounded-lg text-slate-200 whitespace-pre-wrap leading-relaxed border border-slate-800">
                  {outputResult}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Framework Builder (Genkit-Inspired Pipeline Builder) */}
      {activeTab === 'PIPELINE' && (
        <div className="space-y-4">
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-100">Genkit-Inspired Visual Framework Pipeline</h3>
              <p className="text-xs text-slate-400">Ułóż węzły przepływu danych agentycznego bez zaleceń i kosztów.</p>
            </div>
            <button className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg border border-slate-700 flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /> Dodaj Węzeł
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {pipelineNodes.map((node, idx) => (
              <div key={node.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 relative group hover:border-amber-500/50 transition">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                    Krok #{idx + 1} &bull; {node.type}
                  </span>
                  <span className="text-[10px] text-slate-500">{node.provider}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-200">{node.label}</h4>
                <div className="text-[11px] text-slate-400 bg-slate-900 p-2 rounded border border-slate-800">
                  Zdefiniowana walidacja schema & zero-leak redakcja
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Benchmark Matrix */}
      {activeTab === 'BENCHMARK' && (
        <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-100">Macierz Wydajności i Jakości Modelowej (Benchmark Matrix)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="p-2">Model / Provider</th>
                  <th className="p-2">Trafność Sceny</th>
                  <th className="p-2">Halucynacja</th>
                  <th className="p-2">Latency (ms)</th>
                  <th className="p-2">Koszt / 1k Tokens</th>
                  <th className="p-2">Status Redakcji</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="p-2 font-bold text-amber-400">Gemini 1.5 Pro</td>
                  <td className="p-2 text-emerald-400">98.4%</td>
                  <td className="p-2 text-emerald-400">0.2%</td>
                  <td className="p-2">240 ms</td>
                  <td className="p-2">$0.00125</td>
                  <td className="p-2 text-emerald-400">PASSED</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-sky-400">NVIDIA NIM LLaMA 3.3</td>
                  <td className="p-2 text-emerald-400">95.1%</td>
                  <td className="p-2 text-amber-400">1.1%</td>
                  <td className="p-2">120 ms</td>
                  <td className="p-2 text-emerald-400">FREE / $0.00</td>
                  <td className="p-2 text-emerald-400">PASSED</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-purple-400">Claude 3.5 Sonnet</td>
                  <td className="p-2 text-emerald-400">99.0%</td>
                  <td className="p-2 text-emerald-400">0.1%</td>
                  <td className="p-2">380 ms</td>
                  <td className="p-2">$0.00300</td>
                  <td className="p-2 text-emerald-400">PASSED</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
