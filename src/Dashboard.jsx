import { useState } from "react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const NAV_MAIN = [
  { label: "Dashboard",    active: true,  icon: <GridIcon /> },
  { label: "Transactions", active: false, icon: <TableIcon /> },
  { label: "Contacts",     active: false, icon: <ContactsIcon /> },
  { label: "Features",     active: false, icon: <FeaturesIcon /> },
  { label: "Library",      active: false, icon: <LibraryIcon /> },
];

const NAV_SETTINGS = [
  { label: "Base Wallet",  icon: <WalletIcon /> },
  { label: "My Contacts",  icon: <MyContactsIcon /> },
  { label: "Invoices",     icon: <InvoicesIcon /> },
  { label: "Schedules",    icon: <SchedulesIcon /> },
];

const SPEND_BARS  = [28,42,35,55,38,48,62,80,45,58];
const SAVE_BARS   = [45,30,55,40,65,50,75,42,68,55];
const CREDIT_BARS = [38,52,32,58,42,65,50,32,78,42];

const LATEST = [
  { date: "Mon, Mar 1", items: [
    { id:1, label:"Payment Sent to Shakir",  amt:"$560.00",   color:"text-orange-500", icon:"swap" },
    { id:2, label:"Salary from Redwhale",    amt:"$12,200.00",color:"text-gray-800",   icon:"swap" },
    { id:3, label:"Money Sent to Wise.com",  amt:"$3,000.00", color:"text-orange-500", icon:"send" },
  ]},
  { date: "Mon, Mar 1", items: [
    { id:4, label:"Purchased Macbook Pro",   amt:"$5560.00",  color:"text-orange-500", icon:"swap" },
  ]},
];

const UPCOMING = [
  { period:"Today", items:[
    { id:1, label:"Water Bill",             sub:"Unsuccessfully", amt:"- $280",  amtColor:"text-rose-500",   bg:"bg-blue-500",   icon:"drop" },
  ]},
  { period:"Tomorrow", items:[
    { id:2, label:"Income: Salary Oct",     sub:"Successfully",   amt:"+$1200",  amtColor:"text-gray-800",   bg:"bg-red-500",    icon:"briefcase" },
    { id:3, label:"Electric Bill",          sub:"Successfully",   amt:"- $480",  amtColor:"text-rose-500",   bg:"bg-blue-400",   icon:"zap" },
    { id:4, label:"Income : Jane transfers",sub:"Successfully",   amt:"+ $500",  amtColor:"text-gray-800",   bg:"bg-amber-400",  icon:"grid" },
    { id:5, label:"Income : Jane transfers",sub:"Successfully",   amt:"+ $500",  amtColor:"text-gray-800",   bg:"bg-amber-400",  icon:"grid" },
  ]},
];

/* ─────────────────────────────────────────────
   TINY ICON COMPONENTS (inline SVG, no deps)
───────────────────────────────────────────── */
function GridIcon()       { return <svg viewBox="0 0 20 20" fill="currentColor" className="w-[15px] h-[15px]"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="12" y="2" width="6" height="6" rx="1"/><rect x="2" y="12" width="6" height="6" rx="1"/><rect x="12" y="12" width="6" height="6" rx="1"/></svg>; }
function TableIcon()      { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[15px] h-[15px]"><rect x="2" y="2" width="16" height="16" rx="2"/><path d="M2 7h16M7 7v11"/></svg>; }
function ContactsIcon()   { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[15px] h-[15px]"><path d="M14 17v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1"/><circle cx="8" cy="7" r="3"/><path d="M18 17v-1a4 4 0 0 0-3-3.87M15 4.13a4 4 0 0 1 0 7.74"/></svg>; }
function FeaturesIcon()   { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[15px] h-[15px]"><circle cx="10" cy="10" r="3"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.22 4.22l1.42 1.42M14.36 14.36l1.42 1.42M4.22 15.78l1.42-1.42M14.36 5.64l1.42-1.42"/></svg>; }
function LibraryIcon()    { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[15px] h-[15px]"><path d="M4 19V5.5A2.5 2.5 0 0 1 6.5 3H17v16H6.5A2.5 2.5 0 0 1 4 16.5z"/><path d="M4 16.5A2.5 2.5 0 0 0 6.5 19"/><path d="M8 7h6M8 11h4"/></svg>; }
function WalletIcon()     { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[15px] h-[15px]"><path d="M2 7h16v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7z"/><path d="M2 7V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/><circle cx="13.5" cy="12" r="1.5" fill="currentColor"/></svg>; }
function MyContactsIcon() { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[15px] h-[15px]"><path d="M15 17v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1"/><circle cx="9" cy="7" r="3"/></svg>; }
function InvoicesIcon()   { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[15px] h-[15px]"><path d="M12 2H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z"/><path d="M12 2v5h5M7 11h6M7 14h4"/></svg>; }
function SchedulesIcon()  { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[15px] h-[15px]"><rect x="2" y="4" width="16" height="14" rx="2"/><path d="M2 8h16M6 2v4M14 2v4"/></svg>; }
function ChevronRight()   { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><path d="M7 5l5 5-5 5"/></svg>; }
function SearchIcon()     { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><circle cx="9" cy="9" r="6"/><path d="m17 17-4-4"/></svg>; }
function ChatIcon()       { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]"><path d="M18 10c0 3.87-3.58 7-8 7a8.84 8.84 0 0 1-3.47-.71L2 18l1.47-3.88A6.86 6.86 0 0 1 2 10c0-3.87 3.58-7 8-7s8 3.13 8 7z"/></svg>; }
function MailIcon()       { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]"><rect x="2" y="4" width="16" height="13" rx="2"/><path d="m2 4 8 7 8-7"/></svg>; }
function DotsIcon()       { return <svg viewBox="0 0 20 20" fill="currentColor" className="w-[18px] h-[18px]"><circle cx="4" cy="10" r="1.5"/><circle cx="10" cy="10" r="1.5"/><circle cx="16" cy="10" r="1.5"/></svg>; }
function ChevronDown()    { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3"><path d="M5 7l5 5 5-5"/></svg>; }
function FilterIcon()     { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M3 5h14M6 10h8M9 15h2"/></svg>; }
function MagnifyIcon()    { return <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><circle cx="9" cy="9" r="5"/><path d="m15 15-3.5-3.5"/></svg>; }
function ArrowUpIcon()    { return <svg viewBox="0 0 20 20" fill="currentColor" className="w-2.5 h-2.5"><path d="M10 4l6 8H4z"/></svg>; }
function ArrowDownIcon()  { return <svg viewBox="0 0 20 20" fill="currentColor" className="w-2.5 h-2.5"><path d="M10 16l6-8H4z"/></svg>; }

function SwapIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="#9ca3af" strokeWidth="2" className="w-4 h-4">
      <path d="M7 14V5M7 5 4 8M7 5l3 3"/><path d="M13 6v9m0 0 3-3m-3 3-3-3"/>
    </svg>
  );
}
function SendIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="#9ca3af" strokeWidth="2" className="w-4 h-4">
      <line x1="18" y1="2" x2="9" y2="11"/><polygon points="18 2 12 18 9 11 2 8 18 2"/>
    </svg>
  );
}

/* Upcoming transaction coloured icon */
function UpIcon({ type, bg }) {
  const icons = {
    drop:      <svg viewBox="0 0 20 20" fill="white" className="w-4 h-4"><path d="M10 2s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z"/></svg>,
    briefcase: <svg viewBox="0 0 20 20" fill="white" className="w-4 h-4"><rect x="2" y="7" width="16" height="11" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>,
    zap:       <svg viewBox="0 0 20 20" fill="white" className="w-4 h-4"><path d="M11 2 4 11h7l-2 7 9-10h-7z"/></svg>,
    grid:      <svg viewBox="0 0 20 20" fill="white" className="w-4 h-4"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="12" y="2" width="6" height="6" rx="1"/><rect x="2" y="12" width="6" height="6" rx="1"/><rect x="12" y="12" width="6" height="6" rx="1"/></svg>,
  };
  return (
    <div className={`w-8 h-8 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
      {icons[type]}
    </div>
  );
}

/* Mini bar chart */
function BarChart({ data, accentColor, accentIndex }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-[3px] h-12 w-28">
      {data.map((v, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm"
          style={{
            height: `${(v / max) * 100}%`,
            backgroundColor: i === accentIndex ? accentColor : "#e5e7eb",
            minHeight: 3,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   SIDEBAR
───────────────────────────────────────────── */
function Sidebar() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <aside className="w-[210px] min-h-screen bg-white flex-shrink-0 flex flex-col py-6 px-4 shadow-[2px_0_12px_rgba(0,0,0,0.04)]">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-2 mb-8">
        <div className="w-7 h-7 bg-violet-600 rounded-lg flex items-center justify-center">
          <svg viewBox="0 0 20 20" fill="white" className="w-4 h-4">
            <path d="M11 2 4 11h7l-2 7 9-10h-7z"/>
          </svg>
        </div>
        <span className="font-bold text-gray-900 text-[17px] tracking-tight">Super Finti</span>
      </div>

      {/* Main Nav */}
      <p className="text-[11px] text-gray-900 font-semibold uppercase tracking-widest px-2 mb-2">
           Main Navigation
      
      </p>
      <nav className="flex flex-col gap-0.5 mb-6">
        {NAV_MAIN.map(({ label, icon }) => {
          const on = activeNav === label;
          return (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              className={`flex items-center justify-between px-3 py-[9px] rounded-xl text-[13px] font-medium transition-all ${
                on ? "bg-violet-50 text-violet-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className={on ? "text-violet-500" : "text-gray-400"}>{icon}</span>
                {label}
              </span>
              <span className="text-gray-300"><ChevronRight /></span>
            </button>
          );
        })}
      </nav>

      {/* Settings Nav */}
      <p className="text-[11px] text-gray-900 font-semibold uppercase tracking-widest px-2 mb-2">
        Settings &amp; Schedules
      </p>
      <nav className="flex flex-col gap-0.5">
        {NAV_SETTINGS.map(({ label, icon }) => {
          const on = activeNav === label;
          return (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              className={`flex items-center justify-between px-3 py-[9px] rounded-xl text-[13px] font-medium transition-all ${
                on ? "bg-violet-50 text-violet-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className={on ? "text-violet-500" : "text-gray-400"}>{icon}</span>
                {label}
              </span>
              <span className="text-gray-300"><ChevronRight /></span>
            </button>
          );
        })}
      </nav>

      {/* Help Card */}
      <div className="mt-auto pt-6">
  <div className="relative bg-gradient-to-br from-amber-300 via-orange-300 to-orange-400 rounded-[18px] px-4 pt-10 pb-8 text-center overflow-visible shadow-lg">

    {/* Floating icon */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.25)] z-10">
  <span className="text-orange-500 font-bold text-lg leading-none">?</span>
</div>

    <p className="text-gray-800 font-semibold text-sm mt-3">Help Center</p>

    <p className="text-orange-900/80 text-[13px] leading-snug">
      Having trouble in Finti.
    </p>

    <p className="text-orange-900/70 text-[13px] leading-snug mb-3">
      Please contact us for more questions.
    </p>

    <button className="w-full bg-white text-gray-700 rounded-xl py-[9px] text-[11px] font-semibold hover:bg-amber-50 transition">
      Go To Help Center
    </button>

    {/* ✅ circles INSIDE */}
    <div className="absolute -top-6 -left-6 w-28 h-28 bg-white/30 rounded-full"></div>
    <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/25 rounded-full"></div>

  </div>
</div>
    </aside>
  );
}

/* ─────────────────────────────────────────────
   HEADER (inside gradient area)
───────────────────────────────────────────── */
function Header() {
  return (
    <div className="flex items-center justify-between px-7 pt-5 pb-2">
      {/* Search */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60">
          <SearchIcon />
        </span>
        <input
          type="text"
          placeholder="Search..."
          className="pl-9 pr-4 py-[9px] bg-white/20 text-white placeholder-white font-medium rounded-xl text-[13px] outline-none border border-white/30 w-52 focus:bg-white/40 transition-colors"

        />
      </div>

      {/* Center icons */}
      <div className="flex items-center gap-5 text-white/75">
        <button className="hover:text-white transition-colors"><ChatIcon /></button>
        <button className="hover:text-white transition-colors relative">
          <MailIcon />
          <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-red-400 rounded-full"/>
        </button>
        <button className="hover:text-white transition-colors"><DotsIcon /></button>
      </div>

      {/* Right links + user */}
      <div className="flex items-center gap-6">
        <button className="text-white/85 text-sm font-medium hover:text-white transition-colors">Wallet</button>
        <button className="text-white/85 text-sm font-medium hover:text-white transition-colors">Invoices</button>
        <div className="flex items-center gap-2">
          <span className="text-white text-sm font-semibold">Hi, Shakir</span>
          <div className="w-9 h-9 rounded-full bg-amber-400 overflow-hidden border-[2.5px] border-white/40 flex items-center justify-center">
            <svg viewBox="0 0 20 20" fill="white" className="w-5 h-5">
              <path d="M10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-7 9a7 7 0 1 1 14 0H3z"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   TOP 3 CARDS
───────────────────────────────────────────── */
function Cards() {
  return (
    <div className="grid grid-cols-3 gap-5 px-7 pt-4 pb-8 relative z-50 -mb-20">

      {/* Credit Card */}
      <div className="relative bg-gradient-to-br from-[#c8f5c2] via-[#dafad2] to-[#edfde8] rounded-2xl p-5 overflow-hidden shadow-sm">
        <div className="absolute -right-5 -top-5 w-28 h-28 bg-green-300/25 rounded-full pointer-events-none"/>
        <div className="absolute right-4 bottom-4 w-16 h-16 bg-green-200/30 rounded-full pointer-events-none"/>
        {/* chip */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="w-8 h-[22px] bg-gray-800 rounded-md"/>
          <div className="w-5 h-[22px] bg-gray-500/50 rounded-full"/>
        </div>
        <p className="text-[9.5px] text-gray-400 uppercase tracking-[0.12em] mb-[3px]">Card Number</p>
        <p className="text-gray-800 font-bold text-[17px] tracking-[0.2em] mb-4 leading-none">
          3829 4820 4629 5025
        </p>
        <div className="flex gap-8">
          <div>
            <p className="text-[9.5px] text-gray-400 uppercase tracking-[0.1em] mb-0.5">Card Holder Name</p>
            <p className="text-gray-800 font-semibold text-[13px]">Anita Rose</p>
          </div>
          <div>
            <p className="text-[9.5px] text-gray-400 uppercase tracking-[0.1em] mb-0.5">Valid Thru</p>
            <p className="text-gray-800 font-semibold text-[13px]">09/17</p>
          </div>
        </div>
      </div>

      {/* Savings Status */}
      <div className="relative bg-gradient-to-br from-orange-400 to-rose-500 rounded-2xl p-5 overflow-hidden shadow-sm flex flex-col">
        <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-white/10 rounded-full pointer-events-none"/>
        <div className="absolute right-10 bottom-2 w-16 h-16 bg-white/10 rounded-full pointer-events-none"/>
        <div className="flex items-center justify-between mb-5 relative z-10">
          <p className="text-white font-semibold text-[15px]">Your Saving Status</p>
          <button className="w-5 h-5 rounded-full border border-white/50 flex items-center justify-center">
            <span className="text-white text-[10px] font-bold leading-none">?</span>
          </button>
        </div>
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 bg-white/25 rounded-full flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 13H9v-2h4v2zm0-4H9V7h4v4z"/>
            </svg>
          </div>
          <div>
            <p className="text-white font-extrabold text-[32px] leading-none">4.28%</p>
            <p className="text-orange-100 text-sm mt-1">Your spending increased</p>
          </div>
        </div>
      </div>

      {/* Working Balance */}
      <div className="relative bg-gradient-to-br from-cyan-400 to-teal-400 rounded-2xl p-5 overflow-hidden shadow-sm">
        <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full pointer-events-none"/>
        <div className="absolute right-6 bottom-4 w-16 h-16 bg-white/10 rounded-full pointer-events-none"/>
        <div className="flex items-center justify-between relative z-10 mb-4">
          <p className="text-white font-semibold text-[15px]">Your Working Balance</p>
          <button className="text-cyan-100 text-[11px] underline underline-offset-2 hover:text-white transition-colors">
            Saving Account
          </button>
        </div>
        <div className="flex items-end gap-3 relative z-10 mt-6">
          <p className="text-white font-black text-[28px] leading-none tracking-tight">
            PKR 9,250,000
          </p>
          <button className="flex items-center gap-1 bg-white/25 rounded-lg px-2 py-1 mb-0.5">
            <span className="text-white text-[11px] font-semibold">PKR</span>
            <ChevronDown />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ANALYTICS ROW
───────────────────────────────────────────── */
function Analytics() {
  return (
    <div className="mx-7 mb-5 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="grid grid-cols-3 divide-x divide-gray-100">
        {/* Spending */}
        <div className="px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-gray-400 mb-1">Spending By Week</p>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-[22px] font-bold text-orange-500 leading-none">210k</p>
              <span className="flex items-center gap-0.5 bg-green-50 text-green-600 text-[10px] font-semibold rounded-full px-1.5 py-0.5">
                23k <ArrowUpIcon />
              </span>
            </div>
            <p className="text-[11px] text-gray-400">Current Month</p>
          </div>
          <BarChart data={SPEND_BARS} accentColor="#f97316" accentIndex={7} />
        </div>

        {/* Savings */}
        <div className="px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-gray-400 mb-1">Savings</p>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-[22px] font-bold text-indigo-600 leading-none">185k</p>
              <span className="flex items-center gap-0.5 bg-green-50 text-green-600 text-[10px] font-semibold rounded-full px-1.5 py-0.5">
                45k <ArrowUpIcon />
              </span>
            </div>
            <p className="text-[11px] text-gray-400">Current Month</p>
          </div>
          <BarChart data={SAVE_BARS} accentColor="#4f46e5" accentIndex={6} />
        </div>

        {/* Credit */}
        <div className="px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-gray-400 mb-1">Credit Card Spendings</p>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-[22px] font-bold text-emerald-500 leading-none">124k</p>
              <span className="flex items-center gap-0.5 bg-rose-50 text-rose-500 text-[10px] font-semibold rounded-full px-1.5 py-0.5">
                29% <ArrowDownIcon />
              </span>
            </div>
            <p className="text-[11px] text-gray-400">Current Month</p>
          </div>
          <BarChart data={CREDIT_BARS} accentColor="#10b981" accentIndex={8} />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   TRANSACTIONS
───────────────────────────────────────────── */
function Transactions() {
  return (
    <div className="grid grid-cols-5 gap-5 px-7 pb-7">

      {/* Latest Transactions */}
      <div className="col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-bold text-gray-800">Latest Transactions</h2>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-400">
              <MagnifyIcon />
            </button>
            <button className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-400">
              <FilterIcon />
            </button>
          </div>
        </div>

        {LATEST.map((group, gi) => (
          <div key={gi} className="mb-4 last:mb-0">
            <p className="text-[11px] text-gray-400 font-medium mb-3">{group.date}</p>
            <div className="flex flex-col gap-[14px]">
              {group.items.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                      {tx.icon === "send" ? <SendIcon /> : <SwapIcon />}
                    </div>
                    <span className="text-[13px] text-gray-700 font-medium">{tx.label}</span>
                  </div>
                  <span className={`text-[13px] font-semibold ${tx.color}`}>{tx.amt}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Transactions */}
      <div className="col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-bold text-gray-800">Upcoming Transactions</h2>
          <button className="text-[12px] text-violet-500 font-semibold hover:text-violet-700 transition-colors">
            View All
          </button>
        </div>

        {UPCOMING.map((group, gi) => (
          <div key={gi} className="mb-4 last:mb-0">
            <p className="text-[11px] text-gray-400 font-medium mb-3">{group.period}</p>
            <div className="flex flex-col gap-[14px]">
              {group.items.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <UpIcon type={tx.icon} bg={tx.bg} />
                    <div>
                      <p className="text-[13px] text-gray-700 font-medium leading-tight">{tx.label}</p>
                      <p className={`text-[11px] mt-0.5 ${tx.sub === "Unsuccessfully" ? "text-rose-400" : "text-gray-400"}`}>
                        {tx.sub}
                      </p>
                    </div>
                  </div>
                  <span className={`text-[13px] font-semibold ${tx.amtColor}`}>{tx.amt}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE ROOT
───────────────────────────────────────────── */
export default function Dashboard() {
  return (
    <div
      className="flex min-h-screen bg-[#f0f0f5]"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Nunito', sans-serif" }}
    >
      <Sidebar />

      {/* Main panel */}
      <div className="flex-1 flex flex-col overflow-hidden rounded-[18px] my-4 mr-4 shadow-lg bg-white overflow-y-auto">

        {/* Purple gradient zone */}
        <div className="relative bg-gradient-to-b from-indigo-800 via-purple-600 to-fuchsia-500">


          {/* Decorative blobs */}
          <div className="absolute top-0 right-12 w-56 h-56 rounded-full bg-purple-400/25 -translate-y-1/2 pointer-events-none blur-2xl"/>
          <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-indigo-300/20 translate-y-1/2 pointer-events-none blur-xl"/>
          <div className="absolute top-1/2 left-1/3 w-32 h-32 rounded-full bg-violet-300/15 pointer-events-none blur-xl"/>

          <Header />
          <Cards />
        </div>

        {/* White body */}
        <div className="flex-1 bg-[#f8f8fb] pt-24 relative z-0">
          <Analytics />
          <Transactions />
        </div>
      </div>
    </div>
  );
}