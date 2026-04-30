
import React from 'react';
import { ReportData } from './types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line, CartesianGrid } from 'recharts';
import { Building2, TrendingUp, Users, Target, ShieldCheck, Mail, Phone, ExternalLink, Award, Globe, Briefcase, Map, BarChart3, AlertCircle, Lightbulb, Heart, Rocket, ListChecks, Truck, LayoutGrid, Clock, ShoppingCart } from 'lucide-react';

const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#06b6d4', '#84cc16', '#ef4444', '#f97316'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-slate-100 rounded-xl shadow-xl">
        <p className="text-xs font-bold text-slate-500 mb-1">{label || payload[0].name}</p>
        <p className="text-sm font-black text-indigo-600">
          {payload[0].value.toLocaleString()} {payload[0].payload.unit || payload[0].unit || '万美金'}
        </p>
      </div>
    );
  }
  return null;
};

const ReportView: React.FC<{ data: ReportData }> = ({ data }) => {
  const info = data?.info || {};
  const culture = info?.culture || { vision: '暂无愿景数据', mission: '暂无使命数据', values: [] };
  const brands = data?.brands || { brands: [], hotProducts: [], brandSalesDistribution: [] };
  const products = data?.products || { salesByCategory: [], trends: [], summary: '暂无分析总结' };
  const business = data?.business || { markets: [], channels: [], demographics: [], futurePlanning: [], devStrategy: '暂无策略数据' };
  const supplyChain = data?.supplyChain || { strategy: '暂无供应链数据', partners: [], logisticsNetwork: '暂无物流数据', risks: [] };
  const competitors = data?.competitors || { list: [], comparison: [] };
  const kdms = data?.kdms || [];
  const painPoints = data?.painPoints || { product: [], supplyChain: [], market: [], industryInsight: '暂无行业洞察' };
  const suggestions = data?.suggestions || [];

  return (
    <div className="flex flex-col items-center gap-12 print:gap-0 animate-fade-in">
      
      {/* Page 1: 封面 */}
      <div className="report-page page-break bg-[#0a2540] text-white overflow-hidden flex flex-col justify-between rounded-3xl print:rounded-none shadow-2xl">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <svg width="100%" height="100%"><rect width="100%" height="100%" fill="url(#pattern-waves)" /></svg>
        </div>
        
        <div className="flex justify-between items-start z-10 p-10">
          <div className="text-sm font-bold tracking-[0.2em] uppercase opacity-70">战略贸易情报档案 | 2024-2026</div>
          <div className="flex items-center gap-3">
            <span className="text-xl font-black">{data.companyName}</span>
            <Building2 size={24} />
          </div>
        </div>

        <div className="space-y-8 z-10 px-10 pb-20">
          <div className="inline-block px-4 py-1.5 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-bold tracking-widest uppercase mb-4 border border-indigo-500/30">
            高价值大客户深度调研 (单位: 万美金)
          </div>
          <h1 className="text-7xl md:text-8xl font-black leading-none tracking-tighter">
            大客户档案<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-300 underline underline-offset-8 decoration-indigo-500">DOSSIER</span>
          </h1>
          <p className="text-2xl md:text-3xl font-light opacity-80 max-w-2xl leading-relaxed mt-6">
             面向中国贸易合作商的全维度深度洞察报告
          </p>
        </div>

        <div className="flex justify-between items-end z-10 p-10 text-sm opacity-60">
          <div>生成日期: 2026年1月</div>
          <div className="text-right uppercase tracking-widest text-[10px] font-bold">商业机密文件 | 禁止外泄</div>
        </div>
      </div>

      {/* Page 2: 目录 */}
      <div className="report-page page-break rounded-3xl print:rounded-none bg-[#0a2540] text-white flex flex-col justify-center px-16">
        <div className="max-w-xl mx-auto w-full py-20 relative">
          <div className="absolute left-[3.5rem] top-10 bottom-10 w-[2px] bg-white/20" />
          <div className="space-y-10">
            {[
              { id: "01", title: "企业介绍", range: "03-05" },
              { id: "02", title: "品牌分析", range: "06-07" },
              { id: "03", title: "产品分析", range: "08-09" },
              { id: "04", title: "业务分析", range: "10-11" },
              { id: "05", title: "供应链分析", range: "12-13" },
              { id: "06", title: "竞争对手分析", range: "14-16" },
              { id: "07", title: "关键决策人分析", range: "17-19" },
              { id: "08", title: "需求痛点分析", range: "20-22" },
              { id: "09", title: "战略合作建议", range: "23-25" }
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-10">
                   <span className="text-3xl font-bold opacity-60 group-hover:opacity-100 transition-opacity w-8">{item.id}</span>
                   <div className="w-4 h-4 rounded-full bg-white border-4 border-indigo-900 z-10 ring-4 ring-transparent group-hover:ring-white/10 transition-all" />
                   <h3 className="text-2xl font-bold tracking-wide group-hover:text-indigo-400 transition-colors">{item.title}</h3>
                </div>
                <span className="text-lg font-medium opacity-60 font-mono">{item.range}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Module 01: 企业介绍 */}
      <div className="report-page page-break rounded-3xl print:rounded-none">
        <header className="flex justify-between items-start mb-12 border-b border-slate-100 pb-8">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-xs mb-1">模块 01 | Module 01</h2>
            <h1 className="text-4xl font-black text-slate-900">企业介绍</h1>
          </div>
          <div className="text-slate-200 text-6xl font-black italic">01</div>
        </header>
        
        <section className="mb-12">
          <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2"><Globe size={24} className="text-indigo-600" /> 企业概况</h3>
          <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
            {info.intro}
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div className="space-y-8">
            <section className="bg-indigo-50 p-8 rounded-[2.5rem] border border-indigo-100">
               <h3 className="font-black text-indigo-800 mb-4 flex items-center gap-2"><Heart size={18} /> 企业文化</h3>
               <div className="space-y-4">
                  <div><p className="text-[10px] uppercase font-bold text-slate-400">愿景 (Vision)</p><p className="text-sm font-bold text-slate-800">{culture.vision}</p></div>
                  <div><p className="text-[10px] uppercase font-bold text-slate-400">使命 (Mission)</p><p className="text-sm text-slate-600 italic">{culture.mission}</p></div>
                  <div><p className="text-[10px] uppercase font-bold text-slate-400">核心价值观</p><div className="flex flex-wrap gap-2 mt-2">{(culture.values || []).map((v, i) => <span key={i} className="px-3 py-1 bg-white text-indigo-600 rounded-lg text-[10px] font-bold border border-indigo-50 shadow-sm">{v}</span>)}</div></div>
               </div>
            </section>
            <div className="p-8 bg-[#0a2540] text-white rounded-[2.5rem] flex justify-between items-center">
               <div>
                  <p className="text-xs opacity-60 mb-1">最近年度营收 ({info.revenue?.year || '2025'})</p>
                  <p className="text-3xl font-black">{info.revenue?.value || '未披露'} <span className="text-sm font-light opacity-60">{info.revenue?.currency || '万美金'}</span></p>
               </div>
               <BarChart3 size={40} className="text-indigo-400 opacity-20" />
            </div>
          </div>
          
          <section>
             <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2"><Clock size={20} className="text-indigo-600" /> 发展历程 (History)</h3>
             <div className="space-y-6 relative ml-4">
                <div className="absolute left-[-16px] top-2 bottom-2 w-px bg-slate-200" />
                {(info.history || []).map((milestone, i) => (
                  <div key={i} className="relative pl-6">
                    <div className="absolute left-[-21px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-600 border-2 border-white shadow-sm" />
                    <span className="text-xs font-black text-indigo-500">{milestone.year}</span>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">{milestone.event}</p>
                  </div>
                ))}
             </div>
          </section>
        </div>
      </div>

      {/* Module 02: 品牌分析 */}
      <div className="report-page page-break rounded-3xl print:rounded-none">
        <header className="flex justify-between items-start mb-12 border-b border-slate-100 pb-8">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-xs mb-1">模块 02 | Module 02</h2>
            <h1 className="text-4xl font-black text-slate-900">品牌分析</h1>
          </div>
          <div className="text-slate-200 text-6xl font-black italic">02</div>
        </header>

        <section className="mb-12">
          <h3 className="text-lg font-black text-slate-900 mb-6">各品牌销售分布 (单位: 万美金)</h3>
          <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 h-[500px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={brands.brandSalesDistribution || []} 
                  dataKey="value" 
                  nameKey="name" 
                  cx="50%" cy="50%" 
                  innerRadius={100} 
                  outerRadius={140} 
                  paddingAngle={5}
                  label={({ name, percent }) => `${name.substring(0,8)} ${(percent * 100).toFixed(0)}%`}
                >
                  {(brands.brandSalesDistribution || []).map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <section className="bg-white p-8 border border-slate-100 rounded-[2.5rem] shadow-sm">
              <h3 className="font-black text-slate-900 mb-6 flex items-center gap-2"><Rocket size={20} className="text-pink-500" /> 爆品与核心系列</h3>
              <div className="space-y-4">
                 {(brands.hotProducts || []).map((p, i) => (
                   <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-sm font-black text-slate-800">{p.name} <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded shadow-sm">{p.category}</span></p>
                      <p className="text-xs text-slate-500 mt-1 italic">{p.reason}</p>
                   </div>
                 ))}
              </div>
           </section>
           <div className="bg-indigo-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 opacity-20 rounded-full -mr-16 -mt-16" />
              <h3 className="font-black mb-4 text-indigo-300">品牌矩阵总结 (2024-2025)</h3>
              <p className="text-sm opacity-80 leading-relaxed italic border-l-2 border-indigo-400 pl-4">
                在 2024-2025 周期内，{data.companyName} 通过核心品牌的差异化布局，实现了工业/电子等非零售业务呈现稳健增长。主要品牌均已按万美金单位统计销售额。
              </p>
           </div>
        </div>
      </div>

      {/* Module 03: 产品分析 */}
      <div className="report-page page-break rounded-3xl print:rounded-none">
        <header className="flex justify-between items-start mb-12 border-b border-slate-100 pb-8">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-xs mb-1">模块 03 | Module 03</h2>
            <h1 className="text-4xl font-black text-slate-900">产品分析</h1>
          </div>
          <div className="text-slate-200 text-6xl font-black italic">03</div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
          <section className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100">
             <h4 className="text-xs font-black text-slate-400 uppercase mb-8 tracking-widest">各品类销售额占比 (单位: 万美金)</h4>
             <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie 
                        data={products.salesByCategory || []} 
                        dataKey="value" 
                        nameKey="category" 
                        cx="50%" cy="50%" 
                        outerRadius={90}
                        label={({ name }) => name.substring(0,6)}
                      >
                        {(products.salesByCategory || []).map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                      <Legend iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
             </div>
          </section>
          <section className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100">
             <h4 className="text-xs font-black text-slate-400 uppercase mb-8 tracking-widest">2024-2025 采购趋势 (万美金)</h4>
             <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={products.trends || []}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="month" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={4} dot={{ r: 4, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff' }} />
                    </LineChart>
                </ResponsiveContainer>
             </div>
          </section>
        </div>

        <section className="p-8 bg-white border-2 border-slate-50 rounded-[2.5rem] shadow-sm">
           <h3 className="font-black text-slate-900 mb-4 flex items-center gap-2"><ListChecks size={22} className="text-indigo-600" /> 产品模块深度分析总结</h3>
           <p className="text-sm text-slate-600 leading-relaxed indent-8">
             {products.summary}
           </p>
        </section>
      </div>

      {/* Module 04: 业务分析 */}
      <div className="report-page page-break rounded-3xl print:rounded-none">
        <header className="flex justify-between items-start mb-12 border-b border-slate-100 pb-8">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-xs mb-1">模块 04 | Module 04</h2>
            <h1 className="text-4xl font-black text-slate-900">业务分析</h1>
          </div>
          <div className="text-slate-200 text-6xl font-black italic">04</div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
           <section>
              <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2"><ShoppingCart size={20} className="text-indigo-600" /> 渠道分布图 (占比%)</h3>
              <div className="h-64 bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={business.channels || []}>
                    <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip />
                    <Bar dataKey="value" fill="#4f46e5" radius={[10, 10, 0, 0]} label={{ position: 'top', fontSize: 10, fill: '#64748b', formatter: (v: number) => `${v}%` }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
           </section>
           <section className="bg-[#0a2540] text-white p-8 rounded-[2.5rem] relative overflow-hidden">
              <h4 className="text-xs font-black text-indigo-400 uppercase mb-6 tracking-widest">核心客群画像 (2024-2025)</h4>
              <div className="h-64">
                 <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={business.demographics || []} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis dataKey="label" type="category" stroke="#fff" fontSize={10} width={70} />
                      <Bar dataKey="male" stackId="a" fill="#3b82f6" />
                      <Bar dataKey="female" stackId="a" fill="#f472b6" />
                   </BarChart>
                 </ResponsiveContainer>
              </div>
              <div className="mt-4 flex gap-4 text-[10px] font-bold">
                 <span className="flex items-center gap-1 text-blue-400"><div className="w-2 h-2 bg-blue-400 rounded-full" /> 男性 (Male)</span>
                 <span className="flex items-center gap-1 text-pink-400"><div className="w-2 h-2 bg-pink-400 rounded-full" /> 女性 (Female)</span>
              </div>
           </section>
        </div>

        <section className="p-8 bg-indigo-50 rounded-[3rem] border border-indigo-100">
           <h3 className="text-xl font-black text-slate-900 mb-4">业务发展与战略规划 (2026+)</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                 <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">客群画像解析</p>
                 <p className="text-xs text-slate-600 leading-relaxed italic">
                    {(business.demographics || [])[0]?.description || '基于 2024-2025 调研数据，客户群体在大客户市场呈现出明显的专业化、年轻化趋势。'}
                 </p>
              </div>
              <div className="space-y-3">
                 <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">未来 3-5 年战略规划</p>
                 {(business.futurePlanning || []).map((plan, i) => (
                   <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100">
                     <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-black text-[10px] shrink-0">{i+1}</div>
                     <p className="text-[11px] text-slate-700 font-medium">{plan}</p>
                   </div>
                 ))}
              </div>
           </div>
        </section>
      </div>

      {/* Module 05: 供应链分析 */}
      <div className="report-page page-break rounded-3xl print:rounded-none">
        <header className="flex justify-between items-start mb-12 border-b border-slate-100 pb-8">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-xs mb-1">模块 05 | Module 05</h2>
            <h1 className="text-4xl font-black text-slate-900">供应链分析</h1>
          </div>
          <div className="text-slate-200 text-6xl font-black italic">05</div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <section className="space-y-6">
            <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
               <h3 className="font-black text-slate-900 mb-4 flex items-center gap-3"><Truck size={22} className="text-indigo-600" /> 核心供应策略 (2025)</h3>
               <p className="text-sm text-slate-600 leading-relaxed">{supplyChain.strategy}</p>
            </div>
            <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm">
               <h3 className="font-black text-slate-900 mb-6 flex items-center gap-2"><LayoutGrid size={20} className="text-indigo-600" /> 主要合作伙伴</h3>
               <div className="flex flex-wrap gap-2">
                 {(supplyChain.partners || []).map((p, i) => <span key={i} className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-black shadow-sm">{p}</span>)}
               </div>
            </div>
          </section>
          <section className="space-y-6">
            <div className="p-8 bg-indigo-900 text-white rounded-[2.5rem]">
               <h3 className="font-black mb-4 flex items-center gap-3"><Map size={22} className="text-indigo-400" /> 物流网络与效率</h3>
               <p className="text-sm opacity-80 leading-relaxed italic">"{supplyChain.logisticsNetwork}"</p>
            </div>
            <div className="p-8 bg-red-50 rounded-[2.5rem] border border-red-100">
               <h3 className="font-black text-red-900 mb-4 flex items-center gap-2"><AlertCircle size={20} /> 供应链风险提示</h3>
               <ul className="space-y-3">
                 {(supplyChain.risks || []).map((r, i) => <li key={i} className="text-xs text-red-700 flex items-start gap-3">
                   <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                   {r}
                 </li>)}
               </ul>
            </div>
          </section>
        </div>
      </div>

      {/* Module 06: 竞争对手分析 */}
      <div className="report-page page-break rounded-3xl print:rounded-none">
        <header className="flex justify-between items-start mb-12 border-b border-slate-100 pb-8">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-xs mb-1">模块 06 | Module 06</h2>
            <h1 className="text-4xl font-black text-slate-900">竞争对手分析</h1>
          </div>
          <div className="text-slate-200 text-6xl font-black italic">06</div>
        </header>
        <div className="overflow-hidden border border-slate-100 rounded-[2.5rem] shadow-lg">
           <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                <tr><th className="px-8 py-6 border-r border-slate-100">对比维度 / 竞对 (2025数据)</th>{competitors.comparison.map((c, i) => <th key={i} className="px-8 py-6 text-indigo-600">{c.name}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                 <tr><td className="px-8 py-6 font-bold bg-slate-50 border-r border-slate-100">目标群体</td>{competitors.comparison.map((c, i) => <td key={i} className="px-8 py-6 text-slate-600">{c.consumerSegment}</td>)}</tr>
                 <tr><td className="px-8 py-6 font-bold bg-slate-50 border-r border-slate-100">价格策略 (万美金)</td>{competitors.comparison.map((c, i) => <td key={i} className="px-8 py-6 text-slate-600 font-black">{c.priceRange}</td>)}</tr>
                 <tr><td className="px-8 py-6 font-bold bg-slate-50 border-r border-slate-100">渠道深度</td>{competitors.comparison.map((c, i) => <td key={i} className="px-8 py-6 text-slate-600">{c.channelLayout}</td>)}</tr>
                 <tr><td className="px-8 py-6 font-bold bg-slate-50 border-r border-slate-100">战略核心差异</td>{competitors.comparison.map((c, i) => <td key={i} className="px-8 py-6 text-slate-500 text-xs italic leading-relaxed">{c.strategyDiff}</td>)}</tr>
              </tbody>
           </table>
        </div>
      </div>

      {/* Module 07: 关键决策人分析 (Purchasing/Sourcing Focus) */}
      <div className="report-page page-break rounded-3xl print:rounded-none min-h-screen">
        <header className="flex justify-between items-start mb-12 border-b border-slate-100 pb-8">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-xs mb-1">模块 07 | Module 07</h2>
            <h1 className="text-4xl font-black text-slate-900">采购与供应决策人</h1>
          </div>
          <div className="text-slate-200 text-6xl font-black italic">07</div>
        </header>
        {kdms.length > 0 && !kdms[0].name?.includes("未找到") ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {kdms.map((kdm, i) => (
              <div key={i} className="bg-white p-5 rounded-[1.5rem] border border-slate-100 hover:shadow-lg transition-all relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity"><Users size={48} /></div>
                 <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black text-lg shadow-md shrink-0">{kdm.name?.[0] || '?'}</div>
                    <div className="overflow-hidden">
                      <h4 className="text-base font-black text-slate-900 leading-tight mb-0.5 truncate">{kdm.name}</h4>
                      <p className="text-[9px] text-indigo-600 font-bold uppercase tracking-widest truncate">{kdm.title}</p>
                    </div>
                 </div>
                 <p className="text-[10px] text-slate-500 leading-relaxed italic mb-3 line-clamp-2">"{kdm.linkedinFocus}"</p>
                 <div className="space-y-2 pt-3 border-t border-slate-50">
                    <div className="flex items-center gap-2 text-[9px] text-slate-600 font-bold">
                       <Mail size={10} className="text-indigo-500" />
                       邮箱: <span className={kdm.email?.includes('未找到') ? 'text-slate-400 font-normal' : 'text-indigo-600'}>{kdm.email || '未找到公开信息'}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                       {(kdm.professionalBackground || []).slice(0, 3).map((bg, j) => <span key={j} className="px-1.5 py-0.5 bg-slate-50 text-slate-500 rounded text-[8px] border border-slate-100">{bg}</span>)}
                    </div>
                 </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-96 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
             <Users size={64} className="text-slate-300 mb-4" />
             <p className="text-slate-500 font-bold text-center px-8">未在 LinkedIn 或官网中找到公开的采购/品类管理决策人信息</p>
             <p className="text-[10px] text-slate-400 mt-2 uppercase">Data Privacy Restrictions or Public Info Unavailable</p>
          </div>
        )}
      </div>

      {/* Module 08: 需求痛点分析 */}
      <div className="report-page page-break rounded-3xl print:rounded-none">
        <header className="flex justify-between items-start mb-12 border-b border-slate-100 pb-8">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-xs mb-1">模块 08 | Module 08</h2>
            <h1 className="text-4xl font-black text-slate-900">需求痛点分析</h1>
          </div>
          <div className="text-slate-200 text-6xl font-black italic">08</div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
           <div className="p-8 bg-red-50 rounded-[2.5rem] border border-red-100">
              <h3 className="font-black text-red-900 mb-6 flex items-center gap-2"><Briefcase size={18} /> 产品端痛点</h3>
              <ul className="space-y-4 text-xs text-slate-700">
                {(painPoints.product || []).map((p, i) => <li key={i} className="flex gap-3">
                  <span className="text-red-400 font-black">0{i+1}</span>
                  {p}
                </li>)}
              </ul>
           </div>
           <div className="p-8 bg-orange-50 rounded-[2.5rem] border border-orange-100">
              <h3 className="font-black text-orange-900 mb-6 flex items-center gap-2"><Truck size={18} /> 供应链痛点</h3>
              <ul className="space-y-4 text-xs text-slate-700">
                {(painPoints.supplyChain || []).map((p, i) => <li key={i} className="flex gap-3">
                   <span className="text-orange-400 font-black">0{i+1}</span>
                   {p}
                </li>)}
              </ul>
           </div>
           <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100">
              <h3 className="font-black text-blue-900 mb-6 flex items-center gap-2"><Target size={18} /> 市场端痛点</h3>
              <ul className="space-y-4 text-xs text-slate-700">
                {(painPoints.market || []).map((p, i) => <li key={i} className="flex gap-3">
                   <span className="text-blue-400 font-black">0{i+1}</span>
                   {p}
                </li>)}
              </ul>
           </div>
        </div>
        <section className="p-10 bg-[#0a2540] text-white rounded-[3.5rem] relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 opacity-10 rounded-full -mr-32 -mt-32" />
           <h3 className="text-xl font-black mb-6 flex items-center gap-4"><AlertCircle size={28} className="text-indigo-400" /> 2024-2025 深度行业洞察</h3>
           <p className="text-sm leading-relaxed opacity-80 border-l-4 border-indigo-500 pl-8">
             {painPoints.industryInsight}
           </p>
        </section>
      </div>

      {/* Module 09: 战略合作建议 */}
      <div className="report-page page-break rounded-3xl print:rounded-none bg-[#0a2540] text-white">
        <header className="flex justify-between items-start mb-16 border-b border-white/10 pb-8 p-10">
          <div>
            <h2 className="text-indigo-400 font-bold tracking-widest uppercase text-xs mb-1">模块 09 | Module 09</h2>
            <h1 className="text-4xl font-black">战略合作建议</h1>
          </div>
          <div className="text-white/10 text-6xl font-black italic">09</div>
        </header>
        <div className="px-10 pb-20">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
              {suggestions.map((s, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] group hover:bg-white/10 transition-all">
                   <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-sm">{i+1}</div>
                      <h4 className="text-lg font-black group-hover:text-indigo-400 transition-colors">{s.title}</h4>
                   </div>
                   <p className="text-sm leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                      {s.detail}
                   </p>
                </div>
              ))}
           </div>
           
           <div className="p-10 bg-indigo-600 rounded-[3rem] flex flex-col items-center text-center shadow-2xl">
              <Lightbulb size={48} className="text-white mb-6" />
              <h3 className="text-2xl font-black mb-4">综合合作切入建议 (基于中国贸易背景)</h3>
              <p className="max-w-2xl text-sm leading-relaxed opacity-90 italic">
                针对 {data.companyName} 在 2024-2025 年展现的供应链压力及品类拓展需求，我们建议以“核心品类数字化供应”为切入点。利用万美金统一计价的财务透明度，不仅能降低其汇率风险，更能为其采购部门提供高效率的交付保障。
              </p>
           </div>
        </div>
      </div>

      {/* 来源页面 */}
      <div className="report-page page-break rounded-3xl print:rounded-none no-print">
        <header className="mb-12"><h1 className="text-3xl font-black text-slate-900">数据参考来源 (2024-2025)</h1></header>
        <div className="grid grid-cols-1 gap-4">
          {(data.sources || []).slice(0, 12).map((source, i) => (
            <a key={i} href={source.uri} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between p-6 bg-white border border-slate-100 rounded-2xl hover:border-indigo-500 transition-all">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-50 text-slate-400 rounded-xl group-hover:bg-indigo-50 group-hover:text-indigo-600"><ExternalLink size={20} /></div>
                <span className="font-bold text-slate-700">{source.title}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportView;
