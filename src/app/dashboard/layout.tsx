"use client";

import React from "react";
import Link from "next/link";
import {
    LayoutDashboard,
    Users,
    Trophy,
    Calendar,
    MessageSquare,
    Bell,
    Settings,
    LogOut,
    Shield,
    Search,
    UserCircle,
    Code2,
    BookOpen,
    Terminal,
    BrainCircuit,
    AlertTriangle,
    X
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { logout, user: fbUser } = useAuth();
    const pathname = usePathname();
    const [userData, setUserData] = useState<any>(null);
    const [showOnboarding, setShowOnboarding] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            if (!fbUser) return;
            try {
                const res = await fetch(`/api/profile/${fbUser.uid}`);
                if (!res.ok) {
                    console.error("Profile fetch failed with status:", res.status);
                    return;
                }
                const data = await res.json();
                if (data.success) {
                    setUserData(data.user);
                    // Show onboarding if specialization or college is missing
                    if (!data.user.specialization || data.user.specialization === "Both") {
                        // Default is "Both", but if they haven't changed bio or anything...
                        // Let's just check for bio placeholder
                        if (data.user.bio.includes("initializing")) {
                            setShowOnboarding(true);
                        }
                    }
                }
            } catch (err) {
                console.error("Layout profile fetch failed:", err);
            }
        };
        fetchProfile();
    }, [fbUser]);

    return (
        <div className="flex h-screen bg-[#030014] text-white">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 hidden md:flex flex-col p-6 glass-card rounded-none">
                <div className="mb-10 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyber-light to-neon-purple rounded-xl flex items-center justify-center font-black text-xl">
                        A×C
                    </div>
                    <span className="font-outfit font-bold text-lg">AI × Cyber</span>
                </div>

                <nav className="flex-1 space-y-2">
                    <SidebarItem icon={<LayoutDashboard size={20} />} label="Overview" href="/dashboard" active={pathname === "/dashboard"} />
                    <SidebarItem icon={<UserCircle size={20} />} label="Profile" href="/dashboard/profile" active={pathname === "/dashboard/profile"} />
                    <SidebarItem icon={<Users size={20} />} label="Teams" href="/dashboard/teams" active={pathname === "/dashboard/teams"} />
                    <SidebarItem icon={<Code2 size={20} />} label="Projects" href="/dashboard/projects" active={pathname === "/dashboard/projects"} />
                    <SidebarItem icon={<BookOpen size={20} />} label="Learning" href="/dashboard/learning" active={pathname === "/dashboard/learning"} />
                    <SidebarItem icon={<Terminal size={20} />} label="AI Tools" href="/dashboard/tools" active={pathname === "/dashboard/tools"} />
                    <SidebarItem icon={<BrainCircuit size={20} />} label="Intelligence Test" href="/dashboard/quiz" active={pathname === "/dashboard/quiz"} />
                    <SidebarItem icon={<Trophy size={20} />} label="Leaderboard" href="/dashboard/leaderboard" active={pathname === "/dashboard/leaderboard"} />
                    <SidebarItem icon={<Calendar size={20} />} label="Events" href="/dashboard/events" active={pathname === "/dashboard/events"} />
                    <SidebarItem icon={<MessageSquare size={20} />} label="Feed" href="/dashboard/feed" active={pathname === "/dashboard/feed"} />
                    <div className="pt-4 pb-2 text-xs uppercase tracking-widest text-white/30 px-3">System</div>
                    <SidebarItem icon={<Bell size={20} />} label="Notifications" href="/dashboard/notifications" active={pathname === "/dashboard/notifications"} />
                    <SidebarItem icon={<Settings size={20} />} label="Settings" href="/dashboard/settings" active={pathname === "/dashboard/settings"} />
                </nav>

                <button
                    onClick={() => logout()}
                    className="mt-auto flex items-center gap-3 p-3 text-white/50 hover:text-red-400 transition-colors"
                >
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-background-dark/50 backdrop-blur-md">
                    <div className="relative w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                        <input
                            type="text"
                            placeholder="Search members, events, or resources..."
                            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-cyber-light/50 transition-colors"
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative">
                            <Bell size={22} className="text-white/70" />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-neon-purple rounded-full" />
                        </button>

                        <Link href="/dashboard/profile" className="flex items-center gap-3 pl-6 border-l border-white/10 group cursor-pointer">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold group-hover:text-cyber-light transition-colors">
                                    {userData?.name || fbUser?.displayName || "Cyber Sentinel"}
                                </p>
                                <p className="text-[10px] text-white/50">{userData?.role || "Member"} // LVL {Math.floor((userData?.points || 0) / 100) + 1}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-[2px] group-hover:scale-105 transition-transform">
                                <div className="w-full h-full rounded-full bg-background-dark flex items-center justify-center overflow-hidden">
                                    {userData?.avatar && !userData.avatar.includes(" ") ? (
                                        <img src={userData.avatar} alt="P" className="w-full h-full object-cover" />
                                    ) : (
                                        <Shield size={20} className="text-cyber-light" />
                                    )}
                                </div>
                            </div>
                        </Link>
                    </div>
                </header>

                {/* Onboarding Banner */}
                {showOnboarding && pathname !== "/dashboard/profile" && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        className="bg-cyber-light/10 border-b border-cyber-light/30 px-8 py-3 flex items-center justify-between"
                    >
                        <div className="flex items-center gap-3 text-cyber-light text-sm">
                            <AlertTriangle size={18} />
                            <span><b className="font-black uppercase tracking-widest">Protocol Incomplete:</b> Your sentinel profile is still initializing. Complete your profile to unlock full network reputation.</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link href="/dashboard/profile">
                                <button className="px-4 py-1.5 bg-cyber-light text-cyber-dark rounded-lg text-xs font-black uppercase tracking-widest hover:shadow-[0_0_15px_rgba(0,168,255,0.4)] transition-all">
                                    Finish Identity
                                </button>
                            </Link>
                            <button onClick={() => setShowOnboarding(false)} className="text-white/30 hover:text-white transition-colors">
                                <X size={16} />
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Dynamic Content */}
                <div className="flex-1 overflow-y-auto p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}

function SidebarItem({ icon, label, active, href }: { icon: React.ReactNode; label: string; active?: boolean; href: string }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${active
                ? "bg-white/10 text-cyber-light shadow-inner shadow-white/5"
                : "text-white/50 hover:bg-white/5 hover:text-white"
                }`}
        >
            {icon}
            <span className="font-medium">{label}</span>
        </Link>
    );
}
