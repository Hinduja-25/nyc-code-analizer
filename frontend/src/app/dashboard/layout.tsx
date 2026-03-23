"use client";

import { motion } from "framer-motion";
import { 
  Building2, 
  LayoutDashboard, 
  FileText, 
  CreditCard, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  Plus, 
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import { usePlanStore } from "@/lib/store/planStore";
import UploadPlanModal from "@/components/dashboard/UploadPlanModal";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  
  const { user, logout } = useAuthStore();
  const { searchQuery, setSearchQuery } = usePlanStore();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const navItems = [
    { name: "Overview", icon: <LayoutDashboard className="w-5 h-5" />, path: "/dashboard" },
    { name: "My Plans", icon: <FileText className="w-5 h-5" />, path: "/dashboard/plans" },
    { name: "Billing", icon: <CreditCard className="w-5 h-5" />, path: "/dashboard/billing" },
    { name: "Settings", icon: <Settings className="w-5 h-5" />, path: "/dashboard/settings" },
  ];

  const userInitials = user?.name
    ? user.name.split(" ").map((n: string) => n[0]).join("").toUpperCase()
    : "U";

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-900">
      
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 lg:relative lg:translate-x-0
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="h-full flex flex-col p-6">
          <Link href="/dashboard" className="flex items-center gap-2 mb-10 group">
            <div className="bg-indigo-600 rounded-lg p-1.5 group-hover:bg-indigo-700 transition-colors">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black text-slate-950 tracking-tighter">Brickly</span>
          </Link>

          <nav className="flex-1 space-y-1">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.path}
                className={`flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all ${
                  pathname === item.path 
                    ? "bg-indigo-50 text-indigo-600 shadow-sm" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  {item.name}
                </div>
                {pathname === item.path && <ChevronRight className="w-4 h-4" />}
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t border-slate-100">
             <div className="flex items-center gap-3 px-4 py-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-xs border border-indigo-100">
                   {userInitials}
                </div>
                <div className="min-w-0">
                   <p className="text-sm font-black text-slate-900 truncate">{user?.name || "User"}</p>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user?.email?.split('@')[0]}</p>
                </div>
             </div>
             <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-bold hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
             >
                <LogOut className="w-5 h-5" />
                Sign Out
             </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-6 md:px-10 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
             <button 
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-slate-400"
             >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
             </button>
             <div className="hidden md:flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 w-80 group focus-within:ring-2 focus-within:ring-indigo-500/10 focus-within:border-indigo-500 transition-all">
                <Search className="w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search projects..." 
                  className="bg-transparent border-none text-sm font-medium focus:outline-none w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
             </div>
          </div>

          <div className="flex items-center gap-4">
             <button className="relative p-2 text-slate-400 hover:text-slate-900 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
             </button>
             <button 
                onClick={() => setShowUploadModal(true)}
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black flex items-center gap-2 active:scale-95 transition-all outline-none"
             >
                <Plus className="w-4 h-4" />
                New Check
             </button>
          </div>
        </header>

        {/* Dash Page */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-50/50">
          {children}
        </main>
      </div>

      <UploadPlanModal isOpen={showUploadModal} onClose={() => setShowUploadModal(false)} />
    </div>
  );
}
