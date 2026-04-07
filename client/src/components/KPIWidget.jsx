import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const KPIWidget = ({ title, value, label, trend, trendValue, icon: Icon, color }) => {
    const isPositive = trend === 'up';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-6 rounded-2xl relative overflow-hidden"
        >
            <div className={cn("absolute top-0 right-0 p-4 opacity-10", color)}>
                <Icon size={64} />
            </div>

            <div className="flex items-center justify-between mb-4">
                <div className={cn("p-3 rounded-xl bg-opacity-10", color.replace('text-', 'bg-'))}>
                    <Icon size={24} className={color} />
                </div>
                {trendValue && (
                    <div className={cn(
                        "flex items-center text-xs font-semibold px-2 py-1 rounded-full",
                        isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    )}>
                        {isPositive ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                        {trendValue}
                    </div>
                )}
            </div>

            <h3 className="text-3xl font-bold text-gray-800 mb-1">{value}</h3>
            <p className="text-gray-500 text-sm font-medium">{title}</p>
            {label && <p className="text-xs text-gray-400 mt-2">{label}</p>}
        </motion.div>
    );
};

export default KPIWidget;
