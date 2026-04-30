
import React from 'react';
import { ReportData } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line } from 'recharts';
import { Building2, TrendingUp, Users, Target, ShieldCheck, Mail, Phone, ExternalLink } from 'lucide-react';

const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];

const ReportView: React.FC<{ data: ReportData }> = ({ data }) => {
  return (
    <div className="flex flex-col items-center gap-12 print:gap-0">
      
      {/* Page 1: Cover */}
      <div className="report-page page-break bg-[#0a2540] text-white overflow-hidden flex flex-col justify-between">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <svg width="100%" height="100%">
            <pattern id="pattern-waves" x="0" y="0" width="100" height="20" patternUnits="userSpaceOnUse">
              <path d="M0 10 Q25 0 50 10 T100 10" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#pattern-waves)" />
          </svg>
        </div>
        
        <div className="flex justify-between items-start z-10">
          <div className="text-sm font-medium tracking-widest uppercase opacity-80">
            Key Account File Demo
          </div>
          <div className="text-2xl font-bold flex items-center gap-2">
            <Building2 size={24} />
            {data.companyName}
          </div>
        </div>

        <div className="space-y-6 z-10">
          <h1 className="text-7xl font-black leading-tight">
            大客户档案<br />
            <span className="text-indigo-400">DOSSIER</span>
          </h1>
          <div className="h-2 w-32 bg-indigo-500 rounded-full" />
          <p className="text-2xl font-light opacity-80">{data.companyName} 深度调研报告</p>
        </div>

        <div className="flex justify-between items-end z-10 text-sm opacity-60">
          <div>Report Generated: {new Date().toLocaleDateString()}</div>
          <div>Confidential Enterprise Data</div>
        </div>
      </div>

      {/* Page 2: Table of Contents */}
      <div className="report-page page-break">
        <div className="flex justify-between items-baseline mb-16 border-b pb-4">
          <h2 className="text-4xl font-bold text-slate-900">CONTENTS</h2>
          <span className="text-slate-400 text-xl font-medium">目 录</span>
        </div>
        
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-100" />
          <div className="space-y-10 pl-20 py-4">
            {[
              { id: "01", title: "企业介绍", sub: "Enterprise Introduction" },
              { id: "02", title: "品牌分析", sub: "Brand Analysis" },
              { id: "03", title: "产品分析", sub: "Product Analysis" },
              { id: "04", title: "业务分析", sub: "Business Analysis" },
              { id: "05", title: "供应链分析", sub: "Supply Chain Analysis" },
              { id: "06", title: "竞争对手分析", sub: "Competitive Landscape" },
              { id: "07", title: "关键决策人分析", sub: "Decision Makers" },
              { id: "08", title: "客户痛点及建议", sub: "Pain Points & Strategy" }
            ].map((item) => (
              <div key={item.id} className="relative group cursor-default">
                <div className="absolute -left-[64px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-4 border-white bg-slate-200 group-hover:bg-indigo-600 transition-colors shadow-sm" />
                <div className="flex items-center gap-8">
                  <span className="text-2xl font-bold text-slate-300 group-hover:text-indigo-200 transition-colors">{item.id}</span>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
                    <p className="text-xs text-slate-400 uppercase tracking-widest">{item.sub}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Page 3: Enterprise Intro */}
      <div className="report-page page-break">
        <header className="flex justify-between items-start mb-12">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase mb-1">About {data.companyName}</h2>
            <h1 className="text-4xl font-black text-slate-900">企业介绍</h1>
          </div>
          <div className="bg-slate-100 px-4 py-2 rounded text-xs font-bold text-slate-400">01</div>
        </header>

        <div className="grid grid-cols-5 gap-12">
          <div className="col-span-2 space-y-8">
            <section>
              <h3 className="text-xl font-bold border-l-4 border-indigo-600 pl-4 mb-4">企业简介</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {data.info.intro}
              </p>
            </section>
            
            <section>
              <h3 className="text-xl font-bold border-l-4 border-indigo-600 pl-4 mb-4">关键数据</h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="p-4 bg-indigo-50 rounded-xl">
                  <p className="text-xs text-indigo-600 font-bold uppercase mb-1">营收范围 ({data.info.revenue.year})</p>
                  <p className="text-2xl font-black text-slate-900">{data.info.revenue.value}</p>
                </div>
              </div>
            </section>
          </div>

          <div className="col-span-3">
            <h3 className="text-xl font-bold border-l-4 border-indigo-600 pl-4 mb-6">公司历史</h3>
            <div className="space-y-4 relative">
              <div className="absolute left-2 top-0 bottom-0 w-px bg-slate-100" />
              {data.info.history.map((h, i) => (
                <div key={i} className="flex gap-4 items-start relative pl-8">
                  <div className="absolute left-0 top-2 w-4 h-4 rounded-full border-2 border-white bg-indigo-200" />
                  <p className="text-sm text-slate-600 leading-relaxed">{h}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {data.info.growthStrategy.map((strat, i) => (
            <div key={i} className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                {i === 0 ? <TrendingUp size={20} /> : <Target size={20} />}
              </div>
              <h4 className="font-bold text-slate-900 mb-2">{strat.category}</h4>
              <ul className="space-y-1">
                {strat.points.map((p, j) => (
                  <li key={j} className="text-xs text-slate-500 flex items-start gap-2">
                    <span className="text-indigo-400">•</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Page 6: Brand & Product Analysis */}
      <div className="report-page page-break">
        <header className="flex justify-between items-start mb-12">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase mb-1">Brand & Product Analysis</h2>
            <h1 className="text-4xl font-black text-slate-900">品牌及产品分析</h1>
          </div>
          <div className="bg-slate-100 px-4 py-2 rounded text-xs font-bold text-slate-400">02-03</div>
        </header>

        <section className="mb-12">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm">A</span>
            品牌结构
          </h3>
          <div className="overflow-hidden border border-slate-100 rounded-2xl">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
                <tr>
                  <th className="px-6 py-4">品牌名称</th>
                  <th className="px-6 py-4">品类</th>
                  <th className="px-6 py-4">定位</th>
                  <th className="px-6 py-4">消费群体</th>
                  <th className="px-6 py-4">渠道</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.brands.brands.map((b, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-bold text-slate-900">{b.name}</td>
                    <td className="px-6 py-4">{b.category}</td>
                    <td className="px-6 py-4 text-xs">{b.positioning}</td>
                    <td className="px-6 py-4">{b.target}</td>
                    <td className="px-6 py-4 text-xs">{b.channels}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-slate-500 italic px-4">
            {data.brands.summary}
          </p>
        </section>

        <section>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm">B</span>
            产品组合与趋势
          </h3>
          <div className="grid grid-cols-2 gap-8">
            <div className="bg-slate-50 p-6 rounded-2xl">
              <h4 className="text-sm font-bold text-slate-500 mb-4 uppercase">产品结构占比</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data.products.structure} dataKey="percentage" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80}>
                      {data.products.structure.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl">
              <h4 className="text-sm font-bold text-slate-500 mb-4 uppercase">采购需求趋势</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.products.trends}>
                    <XAxis dataKey="month" fontSize={10} />
                    <YAxis fontSize={10} />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Page 10: Business Analysis */}
      <div className="report-page page-break">
        <header className="flex justify-between items-start mb-12">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase mb-1">Business Analysis</h2>
            <h1 className="text-4xl font-black text-slate-900">业务分析</h1>
          </div>
          <div className="bg-slate-100 px-4 py-2 rounded text-xs font-bold text-slate-400">04</div>
        </header>

        <div className="grid grid-cols-2 gap-12">
          <section>
            <h3 className="text-xl font-bold mb-6 border-b pb-2">主要市场区域</h3>
            <div className="space-y-4">
              {data.business.markets.map((m, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                  <span className="font-bold text-slate-700">{m.region}</span>
                  <span className="text-indigo-600 font-black">{m.share}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-6 border-b pb-2">营收增长趋势</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.business.growthTrend}>
                  <XAxis dataKey="year" fontSize={10} />
                  <YAxis fontSize={10} />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        <section className="mt-16">
          <h3 className="text-xl font-bold mb-6 border-b pb-2">客户群体画像</h3>
          <div className="bg-indigo-900 text-white p-8 rounded-3xl grid grid-cols-3 gap-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 opacity-20 rounded-full -mr-16 -mt-16" />
            <div className="col-span-2">
              <h4 className="text-lg font-bold mb-4 opacity-80 uppercase tracking-tighter">性别与年龄分布</h4>
              <div className="h-48">
                 <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.business.demographics} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="label" type="category" stroke="#fff" fontSize={12} width={80} />
                    <Tooltip />
                    <Bar dataKey="male" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="female" stackId="a" fill="#f472b6" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="flex flex-col justify-center border-l border-indigo-800 pl-8">
              <p className="text-sm opacity-60 mb-2">主要核心群体</p>
              <p className="text-3xl font-black">18-55岁</p>
              <p className="text-xs opacity-60 mt-4 leading-relaxed">
                制服与设施服务业务的主要受众群体稳定在适龄劳动力，近期女性劳动参与率的提升成为新的增长动力。
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Page 16: KDM Analysis */}
      <div className="report-page page-break">
        <header className="flex justify-between items-start mb-12">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase mb-1">KDM Analysis</h2>
            <h1 className="text-4xl font-black text-slate-900">关键决策人分析</h1>
          </div>
          <div className="bg-slate-100 px-4 py-2 rounded text-xs font-bold text-slate-400">07</div>
        </header>

        <section className="mb-16">
          <h3 className="text-xl font-bold mb-10 text-center">决策层组织架构</h3>
          <div className="flex flex-col items-center gap-8">
            {/* CEO */}
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-slate-200 border-4 border-white shadow-lg flex items-center justify-center overflow-hidden">
                <Users size={40} className="text-slate-400" />
              </div>
              <div className="mt-4 text-center">
                <p className="font-black text-slate-900">{data.kdms[0].name}</p>
                <p className="text-xs text-indigo-600 font-bold uppercase">{data.kdms[0].title}</p>
              </div>
            </div>

            <div className="w-px h-8 bg-slate-200" />
            
            <div className="flex justify-center gap-20">
              {data.kdms.slice(1, 4).map((kdm, i) => (
                <div key={i} className="flex flex-col items-center relative">
                  <div className="absolute -top-4 w-[200px] h-px bg-slate-200 left-1/2 -translate-x-1/2" style={{ display: i === 1 ? 'block' : 'none' }} />
                  <div className="w-16 h-16 rounded-full bg-slate-100 border-2 border-white shadow flex items-center justify-center overflow-hidden">
                    <Users size={28} className="text-slate-400" />
                  </div>
                  <div className="mt-2 text-center">
                    <p className="text-sm font-bold text-slate-800">{kdm.name}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-medium max-w-[120px]">{kdm.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-8">
          {data.kdms.slice(0, 2).map((kdm, i) => (
            <div key={i} className="bg-slate-50 p-6 rounded-3xl border border-white">
               <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                    {kdm.name[0]}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900">{kdm.name}</h4>
                    <p className="text-xs text-indigo-600 font-bold">{kdm.title}</p>
                  </div>
               </div>
               <p className="text-xs text-slate-600 leading-relaxed mb-6">
                 {kdm.bio}
               </p>
               <div className="space-y-2 text-[10px] text-slate-400 font-bold uppercase">
                 <div className="flex items-center gap-2">
                   <Mail size={12} className="text-indigo-400" />
                   {kdm.email}
                 </div>
                 <div className="flex items-center gap-2">
                   <Phone size={12} className="text-indigo-400" />
                   {kdm.phone}
                 </div>
               </div>
            </div>
          ))}
        </section>
      </div>

      {/* Page 19: Demand & Pain Points */}
      <div className="report-page page-break">
        <header className="flex justify-between items-start mb-12">
          <div>
            <h2 className="text-indigo-600 font-bold tracking-widest uppercase mb-1">Pain Point Analysis</h2>
            <h1 className="text-4xl font-black text-slate-900">需求与痛点分析</h1>
          </div>
          <div className="bg-slate-100 px-4 py-2 rounded text-xs font-bold text-slate-400">08</div>
        </header>

        <div className="grid grid-cols-2 gap-x-12 gap-y-16">
          <section className="relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 font-black">
              P
            </div>
            <h3 className="text-lg font-bold mb-6 pl-10 border-b pb-2">产品端痛点</h3>
            <ul className="space-y-3">
              {data.painPoints.product.map((p, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                  <span className="text-indigo-600 font-bold">0{i+1}.</span>
                  {p}
                </li>
              ))}
            </ul>
          </section>

          <section className="relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 font-black">
              M
            </div>
            <h3 className="text-lg font-bold mb-6 pl-10 border-b pb-2">市场端痛点</h3>
            <ul className="space-y-3">
              {data.painPoints.market.map((p, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                  <span className="text-indigo-600 font-bold">0{i+1}.</span>
                  {p}
                </li>
              ))}
            </ul>
          </section>

          <section className="relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 font-black">
              S
            </div>
            <h3 className="text-lg font-bold mb-6 pl-10 border-b pb-2">供应链痛点</h3>
            <ul className="space-y-3">
              {data.painPoints.supplyChain.map((p, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                  <span className="text-indigo-600 font-bold">0{i+1}.</span>
                  {p}
                </li>
              ))}
            </ul>
          </section>

          <section className="relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 font-black">
              T
            </div>
            <h3 className="text-lg font-bold mb-6 pl-10 border-b pb-2">团队与执行</h3>
            <ul className="space-y-3">
              {data.painPoints.personnel.map((p, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                  <span className="text-indigo-600 font-bold">0{i+1}.</span>
                  {p}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-16 bg-slate-900 text-white p-10 rounded-[3rem]">
          <h3 className="text-2xl font-black mb-8 flex items-center gap-4">
            <ShieldCheck size={32} className="text-indigo-400" />
            合作洽谈建议
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.suggestions.map((s, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="text-2xl font-black text-indigo-500 opacity-50">0{i+1}</div>
                <p className="text-sm leading-relaxed opacity-80">{s}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Page: Sources */}
      <div className="report-page page-break no-print">
        <h2 className="text-2xl font-bold mb-8">Data Sources & References</h2>
        <div className="space-y-4">
          {data.sources.map((source, i) => (
            <a 
              key={i} 
              href={source.uri} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl hover:border-indigo-500 hover:shadow-lg transition-all"
            >
              <span className="font-medium text-slate-700">{source.title}</span>
              <ExternalLink size={16} className="text-slate-400" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportView;
