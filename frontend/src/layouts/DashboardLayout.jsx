import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Truck,
    Package,
    Settings,
    Menu,
    Bell,
    Search,
    ChevronLeft
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarLink = ({ to, icon: Icon, children, collapsed }) => (
    <NavLink
        to={to}
        className={({ isActive }) => cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group",
            isActive
                ? "bg-primary-50 text-primary-700 font-medium"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
        )}
    >
        <Icon size={20} className="shrink-0" />
        {!collapsed && (
            <span className="truncate">{children}</span>
        )}
    </NavLink>
);

export default function DashboardLayout({ children }) {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: collapsed ? 80 : 256 }}
                className="bg-white border-r border-gray-200 fixed inset-y-0 left-0 z-20 flex flex-col transition-all duration-300"
            >
                {/* Logo Area */}
                <div className={cn("h-16 flex items-center px-4 border-b border-gray-100", collapsed ? "justify-center" : "justify-between")}>
                    {!collapsed ? (
                        <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                            LogiSaaS
                        </span>
                    ) : (
                        <span className="text-xl font-bold text-primary-600">L</span>
                    )}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="p-1.5 rounded-md hover:bg-gray-100 text-gray-500"
                    >
                        {collapsed ? <Menu size={18} /> : <ChevronLeft size={18} />}
                    </button>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                    <SidebarLink to="/" icon={LayoutDashboard} collapsed={collapsed}>Dashboard</SidebarLink>
                    <div className="pt-4 pb-2 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        {!collapsed && "Operations"}
                    </div>
                    <SidebarLink to="/fleet" icon={Truck} collapsed={collapsed}>Fleet</SidebarLink>
                    <SidebarLink to="/drivers" icon={Users} collapsed={collapsed}>Drivers</SidebarLink>
                    <SidebarLink to="/inventory" icon={Package} collapsed={collapsed}>Inventory</SidebarLink>
                    <div className="pt-4 pb-2 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        {!collapsed && "System"}
                    </div>
                    <SidebarLink to="/settings" icon={Settings} collapsed={collapsed}>Settings</SidebarLink>
                </div>

                {/* User Profile Snippet */}
                <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-sm font-bold">
                            SP
                        </div>
                        {!collapsed && (
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">Sandun Perera</p>
                                <p className="text-xs text-gray-500 truncate">Lead Engineer</p>
                            </div>
                        )}
                    </div>
                </div>
            </motion.aside>

            {/* Main Content */}
            <div className={cn("flex-1 flex flex-col min-h-screen transition-all duration-300", collapsed ? "ml-20" : "ml-64")}>
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-10 flex items-center justify-between px-6">
                    <div className="flex items-center gap-4 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200 focus-within:ring-2 ring-primary-500/20 transition-all w-96">
                        <Search size={18} className="text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search orders, drivers, or tracking IDs..."
                            className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-400"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
