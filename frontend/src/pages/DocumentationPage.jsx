import React, { useState, useEffect } from 'react';
import { BookOpen, FileText, CheckCircle2, Copy, Download, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

export default function DocumentationPage() {
  const [activeDoc, setActiveDoc] = useState('report');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const docs = [
    { id: 'report', label: '📄 Project Report (3,000+ words)' },
    { id: 'architecture', label: '🏗️ System Architecture & Data Flow' },
    { id: 'viva', label: '🎓 35 Viva Voce Questions & Answers' },
    { id: 'presentation', label: '📊 Presentation Slide Deck' },
    { id: 'datasets', label: '📚 Dataset Documentation' }
  ];

  useEffect(() => {
    loadDoc(activeDoc);
  }, [activeDoc]);

  const loadDoc = async (docId) => {
    setLoading(true);
    try {
      const res = await api.getDocument(docId);
      setContent(res.content || '');
    } catch (err) {
      setContent(`# Error Loading Document\n\nCould not fetch documentation for ${docId}.`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="pb-4 border-b border-white/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2.5">
              <h1 className="text-2xl font-extrabold text-[#F1F5F9] tracking-tight">Documentation & Viva Voce Guide</h1>
              <span className="px-2 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981] text-[10px] font-mono font-bold">
                CAPSTONE DEFENSE READY
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              Complete academic documentation: problem formulation, Industry 4.0 mapping, 35 viva questions, and presentation slide deck.
            </p>
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] text-[#10B981] text-xs font-mono font-semibold border border-white/[0.08] transition-colors self-start md:self-auto"
          >
            {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Document Markdown'}</span>
          </button>
        </div>

        {/* Document Selector Tabs */}
        <div className="flex flex-wrap gap-2 mt-5">
          {docs.map((d) => (
            <button
              key={d.id}
              onClick={() => setActiveDoc(d.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors ${
                activeDoc === d.id
                  ? 'bg-[#10B981] text-[#080D18]'
                  : 'bg-[#131F30] text-[#94A3B8] hover:text-[#F1F5F9] border border-white/[0.06]'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Document Reader Container */}
      <div className="p-6 rounded-2xl bg-[#131F30] border border-white/[0.08] shadow-xl overflow-hidden min-h-[500px]">
        {loading ? (
          <div className="flex items-center justify-center py-24 text-[#94A3B8] text-xs font-mono space-x-2">
            <RefreshCw className="w-4 h-4 text-[#10B981] animate-spin" />
            <span>Rendering academic markdown documentation...</span>
          </div>
        ) : (
          <div className="max-w-none text-xs leading-relaxed font-sans space-y-4">
            <pre className="p-5 rounded-xl bg-[#080D18] border border-white/[0.06] text-[#F1F5F9] font-mono text-[11px] overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-[750px]">
              {content}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}