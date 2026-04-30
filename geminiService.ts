
import { GoogleGenAI, Type } from "@google/genai";
import { ReportData } from "./types";

function cleanJsonString(str: string): string {
  try {
    return str.replace(/```json\n?|```/g, "").trim();
  } catch (e) {
    return str;
  }
}

export const generateReport = async (companyName: string): Promise<ReportData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  // Explicitly setting the context as January 2026 per user request
  const prompt = `
    作为资深商业分析师，为一家“中国综合类贸易公司”提供针对“${companyName}”的深度调研报告。
    
    【核心时空背景】：
    1. 当前日期：2026年1月。
    2. 调研范围：重点挖掘 2024年1月 至 2025年12月 期间的最新真实数据。
    
    【核心要求】：
    1. 货币单位：所有销售额、采购额、营收数据必须统一换算并显示为“万美金” (10k USD)。如果原始数据是其他货币，请按汇率换算。
    2. 业务焦点：从中国贸易商角度切入，避开食品和日化类。
    3. 语言：全中文输出。
    
    【各模块细节要求】：
    - 产品分析：展示品类销售额占比时，确保品类名称简洁（避免图表重叠）。采购趋势需覆盖 2024-2025 全年数据。
    - 渠道分布：清晰列出不同渠道（如：B2B直销、代理商、电商平台、线下门店等）的占比及具体含义。
    - 关键决策人分析：请深入搜索 LinkedIn、公司官网及行业新闻，重点寻找该公司的采购、供应、品类管理及供应链相关的关键人员（如：Buyer, Category Manager, Purchasing Manager, Supply Chain Director 等）。
      * 请提供最多 8 个人的真实信息。
      * 必须包含“邮箱(Email)”。如果能搜到真实邮箱则显示，搜不到则标注“未找到公开信息”。
      * 严禁捏造人物，如果找不到真实的采购部门相关人员，请在姓名处标注“未找到公开信息”。
    - 竞争对手：对比 2025 年最新的市场份额和战略动向。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["companyName", "info", "brands", "products", "business", "supplyChain", "competitors", "kdms", "painPoints", "suggestions"],
          properties: {
            companyName: { type: Type.STRING },
            info: {
              type: Type.OBJECT,
              properties: {
                intro: { type: Type.STRING },
                culture: {
                  type: Type.OBJECT,
                  properties: {
                    vision: { type: Type.STRING },
                    mission: { type: Type.STRING },
                    values: { type: Type.ARRAY, items: { type: Type.STRING } }
                  }
                },
                history: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { year: { type: Type.STRING }, event: { type: Type.STRING } } } },
                revenue: {
                  type: Type.OBJECT,
                  properties: {
                    year: { type: Type.STRING },
                    value: { type: Type.STRING, description: "统一为'万美金'格式" },
                    currency: { type: Type.STRING, description: "应为'万美金'" },
                    segments: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, value: { type: Type.NUMBER } } } }
                  }
                },
                news: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { title: { type: Type.STRING }, source: { type: Type.STRING }, date: { type: Type.STRING }, summary: { type: Type.STRING } } } }
              }
            },
            brands: {
              type: Type.OBJECT,
              properties: {
                brands: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, category: { type: Type.STRING }, skuCount: { type: Type.NUMBER }, salesValue: { type: Type.NUMBER }, positioning: { type: Type.STRING }, target: { type: Type.STRING } } } },
                brandSalesDistribution: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, value: { type: Type.NUMBER } } } },
                hotProducts: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, reason: { type: Type.STRING }, category: { type: Type.STRING } } } }
              }
            },
            products: {
              type: Type.OBJECT,
              properties: {
                salesByCategory: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { category: { type: Type.STRING }, value: { type: Type.NUMBER }, unit: { type: Type.STRING, description: "应为'万美金'" } } } },
                summary: { type: Type.STRING },
                trends: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { month: { type: Type.STRING }, value: { type: Type.NUMBER }, unit: { type: Type.STRING } } } }
              }
            },
            business: {
              type: Type.OBJECT,
              properties: {
                markets: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { region: { type: Type.STRING }, share: { type: Type.STRING } } } },
                channels: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, value: { type: Type.NUMBER } } } },
                demographics: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, male: { type: Type.NUMBER }, female: { type: Type.NUMBER }, description: { type: Type.STRING } } } },
                futurePlanning: { type: Type.ARRAY, items: { type: Type.STRING } },
                devStrategy: { type: Type.STRING }
              }
            },
            supplyChain: {
              type: Type.OBJECT,
              properties: {
                strategy: { type: Type.STRING },
                partners: { type: Type.ARRAY, items: { type: Type.STRING } },
                logisticsNetwork: { type: Type.STRING },
                risks: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            competitors: {
              type: Type.OBJECT,
              properties: {
                list: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, share: { type: Type.NUMBER } } } },
                comparison: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, consumerSegment: { type: Type.STRING }, productCategories: { type: Type.ARRAY, items: { type: Type.STRING } }, priceRange: { type: Type.STRING }, channelLayout: { type: Type.STRING }, strategyDiff: { type: Type.STRING } } } }
              }
            },
            kdms: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  title: { type: Type.STRING },
                  role: { type: Type.STRING },
                  bio: { type: Type.STRING },
                  email: { type: Type.STRING, description: "搜不到则写'未找到公开信息'" },
                  linkedinFocus: { type: Type.STRING },
                  professionalBackground: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            },
            painPoints: {
              type: Type.OBJECT,
              properties: {
                product: { type: Type.ARRAY, items: { type: Type.STRING } },
                supplyChain: { type: Type.ARRAY, items: { type: Type.STRING } },
                market: { type: Type.ARRAY, items: { type: Type.STRING } },
                industryInsight: { type: Type.STRING }
              }
            },
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  detail: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("模型未能返回内容。");
    
    const rawJson = cleanJsonString(text);
    const data: ReportData = JSON.parse(rawJson);
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const groundingChunks = groundingMetadata?.groundingChunks || [];
    data.sources = groundingChunks
      .map((chunk: any) => ({ title: chunk.web?.title || "参考来源", uri: chunk.web?.uri || "" }))
      .filter((s: any) => s.uri);

    return data;
  } catch (error) {
    console.error("生成报告错误:", error);
    throw error;
  }
};
