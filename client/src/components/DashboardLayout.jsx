import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import {
    LayoutDashboard, Building2, Gauge, Users, Activity,
    AlertTriangle, FileText, BarChart3, Settings,
    History, User, ListTodo, ClipboardList
} from 'lucide-react';

const roleNavConfig = {
    Admin: [
        { label: 'Dashboard', path: '/dashboard?tab=overview', icon: LayoutDashboard },
        { label: 'Apartments', path: '/dashboard?tab=apartments', icon: Building2 },
        { label: 'Meters', path: '/dashboard?tab=meters', icon: Gauge },
        { label: 'Users', path: '/dashboard?tab=users', icon: Users },
        { label: 'Usage Analytics', path: '/dashboard?tab=analytics', icon: Activity },
        { label: 'Alerts', path: '/dashboard?tab=alerts', icon: AlertTriangle },
        { label: 'Billing', path: '/dashboard?tab=billing', icon: FileText },
        { label: 'Reports', path: '/dashboard?tab=reports', icon: BarChart3 },
        { label: 'Settings', path: '/dashboard?tab=settings', icon: Settings },
    ],
    User: [
        { label: 'Dashboard', path: '/dashboard?tab=overview', icon: LayoutDashboard },
        { label: 'My Usage', path: '/dashboard?tab=usage', icon: Activity },
        { label: 'Alerts', path: '/dashboard?tab=alerts', icon: AlertTriangle },
        { label: 'Billing', path: '/dashboard?tab=billing', icon: FileText },
        { label: 'History', path: '/dashboard?tab=history', icon: History },
        { label: 'Profile', path: '/dashboard?tab=profile', icon: User },
    ],
    'Maintenance Staff': [
        { label: 'Dashboard', path: '/dashboard?tab=overview', icon: LayoutDashboard },
        { label: 'Alerts', path: '/dashboard?tab=alerts', icon: AlertTriangle },
        { label: 'Tasks', path: '/dashboard?tab=tasks', icon: ListTodo },
        { label: 'Meters', path: '/dashboard?tab=meters', icon: Gauge },
        { label: 'Logs', path: '/dashboard?tab=logs', icon: ClipboardList },
    ],
    System: [
        { label: 'Dashboard', path: '/dashboard?tab=overview', icon: LayoutDashboard },
        { label: 'Usage Analytics', path: '/dashboard?tab=analytics', icon: Activity },
        { label: 'Reports', path: '/dashboard?tab=reports', icon: BarChart3 },
        { label: 'Settings', path: '/dashboard?tab=settings', icon: Settings },
    ]
};

const DashboardLayout = ({ children, user }) => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    
    // Default to User if role is not mapped
    const activeRole = user?.role || 'User';
    const sidebarItems = roleNavConfig[activeRole] || roleNavConfig.User;

    // Adjust for mobile automatic collapse
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setIsSidebarCollapsed(true);
            } else {
                setIsSidebarCollapsed(false);
            }
        };
        handleResize(); // initial call
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
            <Navbar user={user} />
            <Sidebar 
                items={sidebarItems} 
                isCollapsed={isSidebarCollapsed} 
                setIsCollapsed={setIsSidebarCollapsed} 
            />
            {/* Main content wrapper with margin left based on sidebar state */}
            <main 
                className={`flex-1 pt-20 p-6 overflow-y-auto w-full transition-all duration-300 ease-in-out ${
                    isSidebarCollapsed ? 'md:ml-[70px]' : 'md:ml-60'
                }`}
            >
                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;
