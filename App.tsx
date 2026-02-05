
import React, { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  Download, 
  Home, 
  Calendar, 
  ShieldCheck, 
  MessageSquare, 
  Send,
  ExternalLink,
  X,
  Database,
  User as UserIcon
} from 'lucide-react';
import { USER_PROFILE, TAX_RECORDS, SUPPORTING_DOCS, KHATA_DOCS } from './constants';
import { getGeminiResponse } from './services/geminiService';
import { Message } from './types';

const DocumentCard: React.FC<{ 
  title: string; 
  link: string; 
  icon?: React.ReactNode; 
  subtitle?: string 
}> = ({ title, link, icon, subtitle }) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm active:scale-[0.98] transition-all group">
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
          {icon || <Calendar size={20} />}
        </div>
        <div>
          <h3 className="font-bold text-slate-800 text-sm md:text-base leading-tight">{title}</h3>
          {subtitle && <p className="text-[11px] text-slate-500 uppercase font-medium tracking-wide mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <a 
        href={link} 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-slate-400 hover:text-indigo-600 p-2"
        title="Open"
      >
        <ExternalLink size={18} />
      </a>
    </div>
    <a 
      href={link} 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-indigo-600 transition-all shadow-sm active:shadow-inner"
    >
      <Download size={14} />
      DOWNLOAD PDF
    </a>
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tax' | 'khata' | 'support'>('tax');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Message[]>([
    { role: 'model', text: `Hi ${USER_PROFILE.name}! I'm your BBMP assistant. Ask me anything about your property taxes or Khata.` }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isChatOpen) scrollToBottom();
  }, [chatMessages, isChatOpen]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    const userMsg = inputValue;
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue('');
    setIsTyping(true);

    const response = await getGeminiResponse(userMsg);
    setIsTyping(false);
    setChatMessages(prev => [...prev, { role: 'model', text: response || "I'm having a bit of trouble connecting. Try again?" }]);
  };

  const navItems = [
    { id: 'tax', label: 'Taxes', icon: Calendar },
    { id: 'khata', label: 'Khata', icon: ShieldCheck },
    { id: 'support', label: 'Complaints', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row antialiased">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Database className="text-white" size={24} />
          </div>
          <span className="font-bold text-slate-800 text-lg">TaxVault</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
            >
              <item.icon size={20} />
              {item.id === 'support' ? 'Complaints and acknowledgement' : item.label}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
              {USER_PROFILE.name[0]}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">{USER_PROFILE.name}</p>
              <p className="text-xs text-slate-500">Flat {USER_PROFILE.flatNumber}</p>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{USER_PROFILE.apartment}</p>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-slate-200 px-5 py-4 sticky top-0 z-30 flex items-center justify-between shadow-sm">
        <div>
          <h1 className="text-sm font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">BBMP Repository</h1>
          <p className="text-lg font-black text-slate-900 leading-none">Flat {USER_PROFILE.flatNumber}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-xs font-bold text-slate-800 leading-none">{USER_PROFILE.name}</p>
            <p className="text-[10px] text-slate-500">Begur Ward</p>
          </div>
          <div className="w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md">
            {USER_PROFILE.name[0]}
          </div>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 flex flex-col min-h-screen pb-24 md:pb-8">
        <div className="p-5 md:p-8 max-w-6xl mx-auto w-full">
          
          {/* Mobile Welcome Message */}
          <div className="mb-6 md:mb-8 md:block hidden">
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 mb-2">
              Property Dashboard
            </h1>
            <p className="text-slate-500 text-sm md:text-base">
              Manage your BBMP tax receipts and documents for <span className="font-bold text-indigo-600 underline underline-offset-4 decoration-2">{USER_PROFILE.apartment}</span>.
            </p>
          </div>

          {/* Swift Stats for Mobile */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
            <div className="bg-emerald-500 text-white p-4 rounded-2xl shadow-sm flex flex-col justify-between h-28">
              <ShieldCheck size={20} className="opacity-80" />
              <div>
                <p className="text-[10px] uppercase font-black opacity-80">Tax Status</p>
                <p className="text-lg font-bold">PAID</p>
              </div>
            </div>
            <div className="bg-indigo-600 text-white p-4 rounded-2xl shadow-sm flex flex-col justify-between h-28">
              <Calendar size={20} className="opacity-80" />
              <div>
                <p className="text-[10px] uppercase font-black opacity-80">Total Receipts</p>
                <p className="text-lg font-bold">{TAX_RECORDS.length} Files</p>
              </div>
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm md:flex hidden flex-col justify-between h-28">
              <Home size={20} className="text-indigo-600" />
              <div>
                <p className="text-[10px] uppercase font-black text-slate-400">Location</p>
                <p className="text-lg font-bold text-slate-800">Begur</p>
              </div>
            </div>
          </div>

          {/* Active Content Section */}
          <div className="space-y-6">
            {activeTab === 'tax' && (
              <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center justify-between mb-4 px-1">
                  <h2 className="text-lg font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <Calendar className="text-indigo-600" size={18} />
                    Tax Receipts
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {TAX_RECORDS.slice().reverse().map((tax) => (
                    <DocumentCard 
                      key={tax.year}
                      title={tax.year}
                      subtitle="BBMP Receipt"
                      link={tax.link}
                    />
                  ))}
                </div>
              </section>
            )}

            {activeTab === 'khata' && (
              <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 mb-4 px-1">
                  <ShieldCheck className="text-indigo-600" size={18} />
                  Khata & EC
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {KHATA_DOCS.map((doc) => (
                    <DocumentCard 
                      key={doc.name}
                      title={doc.name}
                      subtitle="Land Record"
                      link={doc.link}
                      icon={<ShieldCheck size={20} />}
                    />
                  ))}
                </div>
              </section>
            )}

            {activeTab === 'support' && (
              <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 mb-4 px-1">
                  <FileText className="text-indigo-600" size={18} />
                  Complaints
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {SUPPORTING_DOCS.map((doc) => (
                    <DocumentCard 
                      key={doc.name}
                      title={doc.name}
                      subtitle="Acknowledgement"
                      link={doc.link}
                      icon={<FileText size={20} />}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* AI FAB - Float above bottom nav */}
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`fixed bottom-24 right-5 p-4 rounded-2xl shadow-xl transition-all z-40 md:bottom-8 md:right-8 ${isChatOpen ? 'bg-slate-900 text-white scale-90' : 'bg-indigo-600 text-white hover:scale-110 active:scale-95'}`}
        >
          {isChatOpen ? <X size={24} /> : <MessageSquare size={24} />}
        </button>

        {/* Mobile-Optimized Chat Drawer */}
        <div className={`fixed inset-x-0 bottom-0 top-0 md:top-auto md:bottom-28 md:right-8 md:left-auto md:w-96 bg-white shadow-2xl transition-all duration-300 z-50 md:rounded-3xl flex flex-col ${isChatOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}`}>
          <div className="bg-slate-900 p-5 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-800 rounded-xl">
                <MessageSquare size={20} className="text-indigo-400" />
              </div>
              <div>
                <p className="font-bold text-sm">Assistant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Online</p>
                </div>
              </div>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="md:hidden p-2 text-slate-400 hover:text-white">
               <X size={24} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50">
            {chatMessages.map((msg, i) => (
              <div 
                key={i} 
                className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-indigo-600 text-white self-end rounded-tr-none ml-auto shadow-md' : 'bg-white text-slate-800 border border-slate-200 self-start rounded-tl-none shadow-sm'}`}
              >
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="bg-white border border-slate-200 self-start p-4 rounded-2xl rounded-tl-none flex gap-1 shadow-sm">
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-4 border-t border-slate-100 bg-white flex gap-2 pb-8 md:pb-4">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your question..."
              className="flex-1 bg-slate-100 border-none focus:ring-2 focus:ring-indigo-600 rounded-2xl px-5 py-3 text-sm placeholder:text-slate-400"
            />
            <button 
              onClick={handleSendMessage}
              className="bg-slate-900 text-white p-3.5 rounded-2xl hover:bg-indigo-600 transition-colors shadow-lg active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
        </div>

        {/* Mobile Bottom Navigation Bar */}
        <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-40 backdrop-blur-lg bg-white/90">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className="flex flex-col items-center gap-1 group relative"
            >
              <div className={`p-1.5 rounded-lg transition-all ${activeTab === item.id ? 'bg-indigo-600 text-white scale-110 shadow-indigo-200 shadow-lg' : 'text-slate-400'}`}>
                <item.icon size={20} />
              </div>
              <span className={`text-[10px] font-black uppercase tracking-tighter transition-all ${activeTab === item.id ? 'text-indigo-600' : 'text-slate-400'}`}>
                {item.label}
              </span>
              {activeTab === item.id && (
                <span className="absolute -top-3 w-1 h-1 bg-indigo-600 rounded-full"></span>
              )}
            </button>
          ))}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex flex-col items-center gap-1 text-slate-400"
          >
            <div className="p-1.5 rounded-lg bg-slate-100 text-slate-500">
               <UserIcon size={20} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter">Profile</span>
          </button>
        </nav>
      </main>
    </div>
  );
};

export default App;
