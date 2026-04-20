import React, { useState, useEffect } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';
import { 
  Zap, ShieldCheck, Cpu, Search, 
  LayoutDashboard, Activity, Settings, 
  Bell, CheckCircle2, AlertCircle, Terminal
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';


const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="flex items-center justify-between">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
        <Icon size={22} className={color.replace('bg-', 'text-')} />
      </div>
      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">{trend}</span>
    </div>
    <div className="mt-4">
      <p className="text-sm text-slate-500 font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
    </div>
  </motion.div>
);

const TaskRow = ({ id, task, status, time }) => (
  <div className="group flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
    <div className="flex items-center gap-4">
      <div className={`w-2 h-2 rounded-full ${status === 'Urgent' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`} />
      <div>
        <p className="text-sm font-semibold text-slate-700">{task}</p>
        <p className="text-xs text-slate-400">ID: {id} • {time}</p>
      </div>
    </div>
    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-xs font-bold bg-white border border-slate-200 px-3 py-1 rounded shadow-sm hover:bg-slate-50">View</button>
      <button className="text-xs font-bold bg-indigo-600 text-white px-3 py-1 rounded shadow-sm hover:bg-indigo-700">Resolve</button>
    </div>
  </div>
);


export default function App() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.tailwindcss.com";
    script.onload = () => setLoading(false);
    document.head.appendChild(script);
    
    return () => {
      document.head.removeChild(script);
    };
  }, []);


  useHotkeys('mod+k', (e) => {
    e.preventDefault();
    setIsCommandOpen(prev => !prev);
  });

  return (
    <div className="min-h-screen flex text-slate-900">
      

      <aside className="w-64 bg-white border-r border-slate-200 p-6 hidden lg:flex flex-col">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <Cpu className="text-white" size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight">OpsHub</span>
        </div>
        
        <nav className="flex-1 space-y-1">
          {[
            { name: 'Dashboard', icon: LayoutDashboard, active: true },
            { name: 'Automations', icon: Zap },
            { name: 'System Logs', icon: Terminal },
            { name: 'Settings', icon: Settings },
          ].map((item) => (
            <div 
              key={item.name}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                item.active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <item.icon size={18} />
              <span className="font-semibold text-sm">{item.name}</span>
            </div>
          ))}
        </nav>

        <div className="mt-auto bg-slate-900 rounded-2xl p-4 text-white">
          <p className="text-xs text-slate-400">System Status</p>
          <p className="text-sm font-bold flex items-center gap-2 mt-1">
            <span className="w-2 h-2 bg-emerald-500 rounded-full" /> All Systems Nominal
          </p>
        </div>
      </aside>

  
      <main className="flex-1 overflow-y-auto">

        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-xl w-96 border border-slate-200">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Search or press ⌘K" 
              className="bg-transparent border-none outline-none text-sm w-full"
              onFocus={() => setIsCommandOpen(true)}
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 w-8 bg-indigo-100 rounded-full border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-xs">
              GS
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-900">Operations Control</h1>
            <p className="text-slate-500 mt-1 font-medium">Efficiency is up 12% this week. Great work!</p>
          </div>

     
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <StatCard title="Hours Saved" value="142.8h" icon={Zap} color="bg-amber-500" trend="+14%" />
            <StatCard title="Automation Health" value="99.2%" icon={ShieldCheck} color="bg-emerald-500" trend="Stable" />
            <StatCard title="Active Workflows" value="24" icon={Activity} color="bg-indigo-500" trend="+2" />
          </div>

  
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-8">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <h2 className="font-bold text-slate-800 flex items-center gap-2">
                    <AlertCircle size={18} className="text-amber-500" />
                    Human Review Required
                  </h2>
                  <button className="text-xs font-bold text-indigo-600 hover:underline">View All</button>
                </div>
                
                <div className="divide-y divide-slate-100">
                  {loading ? (
                  
                    [1, 2, 3, 4].map(i => (
                      <div key={i} className="p-6 space-y-3">
                        <div className="h-4 w-1/3 bg-slate-100 animate-pulse rounded" />
                        <div className="h-3 w-1/2 bg-slate-50 animate-pulse rounded" />
                      </div>
                    ))
                  ) : (
                    <>
                      <TaskRow id="INV-9022" task="Unusual Invoice Amount detected" status="Urgent" time="2 mins ago" />
                      <TaskRow id="USR-4410" task="New Vendor Onboarding Review" status="Normal" time="14 mins ago" />
                      <TaskRow id="SYS-1102" task="API Key Rotation required" status="Normal" time="1 hour ago" />
                      <div className="p-10 text-center">
                        <CheckCircle2 size={32} className="mx-auto text-emerald-500 mb-2 opacity-20" />
                        <p className="text-sm text-slate-400 font-medium">No more anomalies to review.</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 space-y-6">
              <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
                <h3 className="font-bold text-lg mb-2">OpsHub</h3>
                <p className="text-indigo-100 text-sm leading-relaxed">
                  You can approve all urgent tasks by pressing <kbd className="bg-indigo-700 px-1.5 py-0.5 rounded shadow-inner font-mono text-xs">Shift + A</kbd> anywhere on this screen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>


      <AnimatePresence>
        {isCommandOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] flex justify-center pt-[15vh] z-50 p-4"
            onClick={() => setIsCommandOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.98, y: -20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.98, y: -20 }}
              className="bg-white w-full max-w-2xl h-fit rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-5 border-b flex items-center gap-4">
                <Search className="text-slate-400" size={22} />
                <input 
                  autoFocus 
                  className="w-full outline-none text-xl font-medium placeholder:text-slate-300" 
                  placeholder="What would you like to automate?" 
                />
              </div>
              <div className="p-4 space-y-2 max-h-80 overflow-y-auto bg-slate-50/50">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">Quick Commands</p>
                {['Generate Weekly Report', 'Restart Cloud Bots', 'Manage Integrations', 'View Efficiency Analytics'].map(cmd => (
                  <div key={cmd} className="flex items-center justify-between p-3 hover:bg-white hover:shadow-sm rounded-xl cursor-pointer border border-transparent hover:border-slate-200 transition-all text-slate-600 font-medium text-sm">
                    {cmd}
                    <span className="text-[10px] bg-slate-200 text-slate-500 px-2 py-0.5 rounded">Action</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}