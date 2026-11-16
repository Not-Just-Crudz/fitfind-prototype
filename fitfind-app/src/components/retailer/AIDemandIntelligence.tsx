import React, { useState } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  MessageSquare, 
  Send, 
  Bot, 
  DollarSign, 
  Eye, 
  Search, 
  Layers, 
  Zap,
  PackagePlus,
  Compass
} from 'lucide-react';
import { useFitFind } from '../../context/FitFindContext';
import { triggerConfetti } from '../../common/confetti';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AIDemandIntelligence: React.FC = () => {
  const { unmetDemands, applyRestockSuggestion } = useFitFind();
  const [activeTab, setActiveTab] = useState<'unmet' | 'assistant' | 'forecast'>('unmet');

  // AI Retail Assistant Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Marhaba! I am your FitFind Retail Intelligence Assistant. I monitor your 4 Cairo branches, customer search patterns, virtual try-on rates, and warehouse stocks in real-time. What business insight can I analyze for you today?',
      timestamp: 'Just now'
    }
  ]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputQuestion;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuestion('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const q = query.toLowerCase();

      if (q.includes('unmet') || q.includes('demand') || q.includes('black hoodie') || q.includes('shortage')) {
        reply = `Critical Unmet Demand Insight: We detected 194 searches and 46 virtual try-on sessions in the Nasr City area for the Heavyweight Raw Edge Hoodie in Size L (Pitch Black). Because Citystars branch is currently at 0 units, shoppers are dropping off. We estimate ~EGP 63,700 in unrealized revenue. Restocking 35 units will capture this weekend's demand peak.`;
      } else if (q.includes('top viewed') || q.includes('popular') || q.includes('best seller')) {
        reply = `Your top-viewed product this week is the "Giza 86 Compact Cotton Boxy Tee" (2,180 views and 480 try-ons), followed closely by the "Vintage Stone-Washed Trucker Denim Jacket" (1,650 views). The Boxy Tee has a healthy 94% pickup satisfaction rate at your Korba & New Cairo branches.`;
      } else if (q.includes('dead stock') || q.includes('slow') || q.includes('overstocked')) {
        reply = `Branch Analysis: The Brazil Street branch in Zamalek holds 4 units of Tactical Parachute Pants (Olive, Size M) with only 2 views this past week. In contrast, 5A New Cairo has depleted inventory. I recommend transferring 3 units from Zamalek to New Cairo to rebalance inventory without new procurement.`;
      } else if (q.includes('delivery') || q.includes('speed') || q.includes('optimize')) {
        reply = `Fulfillment Telemetry: Average preparation time at Citystars Branch is 14 minutes, but courier transit to New Cairo averages 42 minutes. Suggest dispatching Tagamoa delivery orders directly from your 5A Waterway branch to reduce delivery time by 55% and cut courier costs from 45 EGP to 30 EGP.`;
      } else {
        reply = `Based on your live catalog across 4 Cairo branches: Total active stock is 242 items with 1 active reservation in Nasr City and 1 delivery order currently on route to Makram Ebeid. Customer search velocity in Cairo is trending towards heavyweight streetwear and linen shirts.`;
      }

      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'ai',
        text: reply,
        timestamp: 'Just now'
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="space-y-5 text-slate-800">
      
      {/* Subnavigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('unmet')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'unmet'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200'
          }`}
        >
          <Zap className="w-4 h-4 text-amber-300" />
          <span>Unmet Demand Radar ({unmetDemands.filter(u => u.currentStock === 0).length})</span>
        </button>

        <button
          onClick={() => setActiveTab('assistant')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'assistant'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200'
          }`}
        >
          <Bot className="w-4 h-4 text-purple-300" />
          <span>Merchant Copilot (AI)</span>
        </button>

        <button
          onClick={() => setActiveTab('forecast')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'forecast'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200'
          }`}
        >
          <TrendingUp className="w-4 h-4 text-indigo-300" />
          <span>Demand Funnel & Signals</span>
        </button>
      </div>

      {/* TAB 1: UNMET DEMAND RADAR */}
      {activeTab === 'unmet' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-white border border-purple-200 flex items-start gap-3 shadow-sm">
            <Sparkles className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <h4 className="font-bold text-slate-900 text-sm">
                Unmet Customer Demand Radar
              </h4>
              <p className="text-slate-600 mt-0.5 leading-relaxed">
                FitFind continuously correlates customer search queries, filter combinations, and virtual try-ons against physical store stock. 
                Below are high-intent requests that couldn't be fulfilled due to local stockouts.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {unmetDemands.map(item => {
              const isRestocked = item.currentStock > 0;
              return (
                <div
                  key={item.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    isRestocked 
                      ? 'bg-white border-slate-200 opacity-80' 
                      : 'bg-white border-amber-300 shadow-sm'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    
                    {/* Item Details */}
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-slate-900 text-base">
                          {item.queryOrItem}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px] font-bold border border-slate-200">
                          Size {item.size}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] border border-slate-200">
                          {item.colorName}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold border border-purple-200">
                          Near {item.neighborhood}
                        </span>
                      </div>

                      {/* AI Advice Box */}
                      <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
                        <strong className="text-indigo-600 block mb-0.5 font-bold">AI Restock Recommendation:</strong>
                        {item.aiRestockRecommendation}
                      </p>

                      {/* Demand Signals Metrics */}
                      <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                        <span className="flex items-center gap-1 text-indigo-700 font-medium">
                          <Search className="w-3.5 h-3.5" />
                          <strong>{item.searchImpressions}</strong> local searches
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-purple-700 font-medium">
                          <Sparkles className="w-3.5 h-3.5" />
                          <strong>{item.tryOnAttempts}</strong> virtual try-ons
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-rose-600 font-bold">
                          <DollarSign className="w-3.5 h-3.5" />
                          ~{item.estimatedLostRevenueEgp.toLocaleString()} EGP lost revenue
                        </span>
                      </div>
                    </div>

                    {/* Restock Action Button */}
                    <div className="flex-shrink-0 flex flex-col items-end justify-center min-w-[200px]">
                      {isRestocked ? (
                        <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Restocked ({item.currentStock} in stock)</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            applyRestockSuggestion(item.id);
                            triggerConfetti();
                          }}
                          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-600 hover:to-indigo-700 text-white font-extrabold text-xs shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                        >
                          <PackagePlus className="w-4 h-4" />
                          <span>Execute AI Restock (+30 Units)</span>
                        </button>
                      )}
                      <span className="text-[10px] text-slate-400 mt-1">
                        Updates physical branch inventory in real time
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: AI RETAIL ASSISTANT (LLM) */}
      {activeTab === 'assistant' && (
        <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[520px]">
          
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">FitFind Merchant Copilot</h3>
                <p className="text-[11px] text-slate-500">Grounded in your Cairo branches telemetry & customer demand signals</p>
              </div>
            </div>
            <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-bold">
              Live POS Connected
            </span>
          </div>

          {/* Messages Flow */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs bg-slate-50/50">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-2xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                  msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-purple-600 text-white'
                }`}>
                  {msg.sender === 'user' ? 'Me' : <Bot className="w-4 h-4" />}
                </div>
                <div className={`p-3.5 rounded-2xl leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-sm' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-2 items-center text-slate-500 text-xs italic pl-10">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin" />
                <span>Copilot is analyzing store telemetry...</span>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-4 py-2 border-t border-slate-200 bg-white flex items-center gap-2 overflow-x-auto text-[11px]">
            <span className="text-slate-400 font-bold whitespace-nowrap">Suggested:</span>
            {[
              'Explain our unmet demand report',
              'What is my top viewed item this week?',
              'Which branch has dead stock?',
              'How to optimize delivery speed?'
            ].map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 whitespace-nowrap cursor-pointer transition-colors font-medium"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuestion}
              onChange={(e) => setInputQuestion(e.target.value)}
              placeholder="Ask anything about your Cairo store inventory, conversion, or customer demand..."
              className="flex-1 py-2 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* TAB 3: DEMAND FUNNEL & FORECAST */}
      {activeTab === 'forecast' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-sm">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              <span>Customer Intent Conversion Funnel</span>
            </h4>
            
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>Product Impressions / Searches</span>
                  <span className="font-mono font-bold text-slate-900">4,850</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-indigo-600 w-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>Virtual Try-On Sessions</span>
                  <span className="font-mono font-bold text-slate-900">1,240 (25.5%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-purple-600 w-[25.5%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>In-Store Hold Reservations</span>
                  <span className="font-mono font-bold text-slate-900">182 (3.7%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-emerald-600 w-[15%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>Doorstep Delivery Orders</span>
                  <span className="font-mono font-bold text-slate-900">114 (2.3%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-pink-600 w-[9%]" />
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-sm">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>Next 14-Day Demand Forecast</span>
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="text-emerald-800 font-bold block">▲ +38% Surge Expected</span>
                <p className="mt-0.5 text-slate-700">
                  Heavyweight French Terry Hoodies in Size L & XL driven by forecasted cooler evening temperatures in Cairo.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200">
                <span className="text-indigo-800 font-bold block">▲ +22% In-Store Pickup Preference</span>
                <p className="mt-0.5 text-slate-700">
                  Nasr City & New Cairo shoppers favor 1-hour try-on pickup on Thursday/Friday evenings over standard home delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
