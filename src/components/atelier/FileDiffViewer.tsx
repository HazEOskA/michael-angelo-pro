import React, { useState } from 'react';
import { FileChange } from '../../atelier/types';
import { FileCode, ShieldCheck, ArrowRight, GitCommit, FilePlus, FileEdit, Trash2 } from 'lucide-react';

interface FileDiffViewerProps {
  fileChanges: FileChange[];
}

export const FileDiffViewer: React.FC<FileDiffViewerProps> = ({ fileChanges }) => {
  const [selectedFileId, setSelectedFileId] = useState<string>(
    fileChanges.length > 0 ? fileChanges[0].file_id : ''
  );

  const activeFile = fileChanges.find((f) => f.file_id === selectedFileId) || fileChanges[0];

  return (
    <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl p-5 space-y-4 font-mono">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 text-amber-400" />
          <h2 className="text-base font-serif font-bold text-slate-100">File Diff Telemetry Viewer</h2>
        </div>
        <span className="text-xs text-slate-400">Zmiany: {fileChanges.length} plików</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Left: File List */}
        <div className="space-y-2 md:border-r border-slate-800 pr-2">
          {fileChanges.map((file) => (
            <div
              key={file.file_id}
              onClick={() => setSelectedFileId(file.file_id)}
              className={`p-3 rounded-xl border transition cursor-pointer space-y-1 ${
                selectedFileId === file.file_id
                  ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/30'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 truncate">{file.path}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                    file.change_type === 'created'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : file.change_type === 'modified'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {file.change_type}
                </span>
              </div>
              <span className="text-[10px] text-slate-500 block truncate">{file.workspace}</span>
            </div>
          ))}
        </div>

        {/* Right: Unified Diff Preview */}
        <div className="md:col-span-2 space-y-3">
          {activeFile ? (
            <div className="space-y-3">
              {/* File Hashes Bar */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs flex-wrap gap-2">
                <div className="space-y-0.5">
                  <span className="text-slate-500 text-[10px] block">SHA-256 BEFORE & AFTER</span>
                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="text-slate-500">{activeFile.sha256_before.slice(0, 10)}...</span>
                    <ArrowRight className="w-3 h-3 text-amber-400" />
                    <span className="text-purple-300 font-bold">{activeFile.sha256_after.slice(0, 10)}...</span>
                  </div>
                </div>

                {activeFile.verified && (
                  <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> VERIFIED BY PINOCCHIO
                  </span>
                )}
              </div>

              {/* Diff Text Display */}
              <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 max-h-72 overflow-y-auto text-xs leading-relaxed font-mono">
                {activeFile.unified_diff.split('\n').map((line, idx) => (
                  <div
                    key={idx}
                    className={`whitespace-pre-wrap ${
                      line.startsWith('+')
                        ? 'bg-emerald-500/10 text-emerald-300 font-semibold'
                        : line.startsWith('-')
                        ? 'bg-rose-500/10 text-rose-300'
                        : line.startsWith('@')
                        ? 'text-purple-300 font-bold'
                        : 'text-slate-400'
                    }`}
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500 text-center py-12">Wybierz plik z listy.</p>
          )}
        </div>
      </div>
    </div>
  );
};
