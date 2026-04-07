import { Link, useLocation } from 'react-router-dom';
import { HelpCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

const Sidebar = ({ items = [], isCollapsed, setIsCollapsed }) => {
    const location = useLocation();

    return (
        <aside 
            className={cn(
                "hidden md:flex flex-col bg-white/70 backdrop-blur-lg h-screen fixed pt-20 border-r border-slate-200 shadow-sm transition-all duration-300 z-40",
                isCollapsed ? "w-[70px]" : "w-60"
            )}
        >
            {/* Toggle Button */}
            <button 
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-24 bg-white border border-slate-200 rounded-full p-1 shadow-sm text-slate-500 hover:text-blue-600 transition-colors z-50"
            >
                {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>

            {/* Navigation Items */}
            <div className="flex-1 px-3 space-y-2 py-6 overflow-y-auto overflow-x-hidden no-scrollbar">
                {items.map((item) => {
                    // Extract just the tab query param for exact matching
                    const currentTab = new URLSearchParams(location.search).get('tab');
                    const targetTab = new URLSearchParams(item.path.split('?')[1] || '').get('tab');
                    const isActive = currentTab === targetTab;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            title={isCollapsed ? item.label : ""}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group whitespace-nowrap",
                                isActive
                                    ? "bg-blue-50 text-blue-700 font-semibold shadow-sm"
                                    : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"
                            )}
                        >
                            <item.icon 
                                size={22} 
                                className={cn(
                                    "flex-shrink-0 transition-colors", 
                                    isActive ? "text-blue-600" : "text-slate-400 group-hover:text-blue-500"
                                )} 
                            />
                            <span 
                                className={cn(
                                    "transition-opacity duration-300",
                                    isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100 w-auto"
                                )}
                            >
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
            
            {/* Footer / Help */}
            <div className="p-4 border-t border-slate-200">
                <Link 
                    to="/help" 
                    title={isCollapsed ? "Help & Support" : ""}
                    className={cn(
                        "flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-blue-600 transition-colors rounded-xl hover:bg-slate-100 whitespace-nowrap",
                         isCollapsed ? "justify-center" : ""
                    )}
                >
                    <HelpCircle size={22} className="flex-shrink-0" />
                    <span 
                        className={cn(
                            "transition-opacity duration-300",
                            isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100 w-auto"
                        )}
                    >
                        Help & Support
                    </span>
                </Link>
            </div>
        </aside>
    );
};

export default Sidebar;
