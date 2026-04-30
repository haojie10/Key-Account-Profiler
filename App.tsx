
import React, { useState, useRef } from 'react';
import { Search, FileText, Loader2, Printer, Download, RefreshCw, Sparkles } from 'lucide-react';
import { generateReport } from './geminiService';
import { ReportData } from './types';
import ReportView from './ReportView';

const App: React.FC = () => {
  const [companyName, setCompanyName] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<ReportData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await generateReport(companyName);
      setReport(data);
    } catch (err: any) {
      console.error("Report generation error:", err);
      setError("生成报告时出错。请确保输入了正确的公司名称，或稍后重试。");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadHTML = () => {
    if (!reportRef.current) return;
    
    const content = reportRef.current.innerHTML;
    const tailwindCdn = '<script src="https://cdn.tailwindcss.com"></script>';
    const fonts = '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">';
    const styles = Array.from(document.querySelectorAll('style')).map(s => s.outerHTML).join('\n');
    
    const fullHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <title>${report?.companyName} - 调研报告</title>
          ${fonts}
          ${tailwindCdn}
          ${styles}
          <style>
            body { background: #f8fafc; padding: 20px; font-family: 'Inter', sans-serif; }
            .no-print { display: none !important; }
          </style>
        </head>
        <body>
          <div style="max-width: 1200px; margin: 0 auto;">
            ${content}
          </div>
        </body>
      </html>
    `;

    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report?.companyName}_Dossier.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (report) {
    return (
      <div className="min-h-screen bg-slate-100 pb-20">
        <nav className="no-print bg-white/80 backdrop-blur-md border-b sticky top-0 z-50 px-6 py-4 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-3 font-bold text-indigo-600">
            <div className="p-2 bg-indigo-600 text-white rounded-lg shadow-lg shadow-indigo-200">
              <FileText size={20} />
            </div>
            <span className="text-xl tracking-tight text-slate-900">Key Account Profiler</span>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setReport(null)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
            >
              <RefreshCw size={16} />
              重新搜索
            </button>
            <button 
              onClick={handleDownloadHTML}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 shadow-sm transition-all active:scale-95"
            >
              <Download size={16} className="text-indigo-600" />
              下载 HTML
            </button>
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all active:scale-95"
            >
              <Printer size={16} />
              打印 / PDF
            </button>
          </div>
        </nav>
        <div ref={reportRef} className="max-w-screen-xl mx-auto py-10 px-4">
          <ReportView data={report} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-white to-slate-50">
      <div className="w-full max-w-3xl text-center space-y-10">
        <div className="relative inline-block">
          <div className="p-6 bg-indigo-600 text-white rounded-3xl shadow-2xl shadow-indigo-200 animate-fade-in relative z-10">
            <Sparkles size={64} className="animate-pulse" />
          </div>
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-pink-500 rounded-full blur-xl opacity-50 animate-bounce" />
          <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-blue-500 rounded-full blur-xl opacity-50 animate-bounce" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900">
            大客户档案<span className="text-indigo-600">生成器</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-xl mx-auto leading-relaxed">
            利用 Gemini AI 深度调研全球企业数据，秒级生成专业、精美且可交付的商务报告。
          </p>
        </div>

        <form onSubmit={handleSearch} className="relative group max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative">
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="例如: 腾讯, Aramark, NVIDIA..."
              className="w-full pl-16 pr-40 py-6 bg-white rounded-2xl border-2 border-slate-100 focus:border-indigo-500 focus:ring-8 focus:ring-indigo-500/5 text-xl shadow-xl outline-none transition-all placeholder:text-slate-300"
              disabled={loading}
            />
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={28} />
            <button
              type="submit"
              disabled={loading || !companyName.trim()}
              className="absolute right-3 top-3 bottom-3 px-8 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 shadow-lg shadow-indigo-200 active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : "开始智能调研"}
            </button>
          </div>
        </form>

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-semibold animate-fade-in">
            {error}
          </div>
        )}

        {loading && (
          <div className="space-y-6 pt-4 animate-fade-in">
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
              <span className="text-indigo-600 font-bold tracking-wide uppercase text-sm">正在挖掘深度商业情报</span>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {["分析最新财报", "追踪高管动态", "评估市场份额", "识别核心痛点"].map((step, i) => (
                <div key={i} className="px-4 py-2 bg-white rounded-full text-xs font-bold text-slate-400 border border-slate-100 shadow-sm animate-pulse" style={{ animationDelay: `${i * 150}ms` }}>
                  {step}
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && (
          <div className="pt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left animate-fade-in" style={{ animationDelay: '0.6s' }}>
            {[
              { title: "实时调研", desc: "利用 Search Grounding 获取 2024-2025 最新财报与动态", icon: <RefreshCw size={20} className="text-indigo-500" /> },
              { title: "全景视图", desc: "涵盖品牌、产品、财务、竞争对手及 KDM 多维深度分析", icon: <FileText size={20} className="text-blue-500" /> },
              { title: "专业交付", desc: "精美排版，支持 HTML 下载及 PDF 导出，适用于任何商务场合", icon: <Sparkles size={20} className="text-pink-500" /> }
            ].map((feat, i) => (
              <div key={i} className="p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="mb-4">{feat.icon}</div>
                <h3 className="font-bold text-slate-900 mb-2">{feat.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
