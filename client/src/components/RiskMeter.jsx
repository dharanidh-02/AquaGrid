import { motion } from 'framer-motion';

const RiskMeter = ({ riskLevel }) => {
    // 0 = Low, 50 = Medium, 100 = High
    // Normalize string to percentage
    let percentage = 20;
    let color = 'bg-green-500';
    let label = 'Low Risk';

    if (riskLevel === 'Medium') {
        percentage = 50;
        color = 'bg-yellow-500';
        label = 'Medium';
    } else if (riskLevel === 'High') {
        percentage = 85;
        color = 'bg-red-500';
        label = 'Critical';
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-end">
                <span className="text-gray-500 font-medium">Stress Level</span>
                <span className={`font-bold ${color.replace('bg-', 'text-')}`}>{label}</span>
            </div>

            <div className="h-4 w-full bg-gray-200 rounded-full overflow-hidden relative">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${color} rounded-full relative`}
                >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </motion.div>
            </div>

            <p className="text-xs text-gray-400">
                Based on current supply vs demand ratio
            </p>
        </div>
    );
};

export default RiskMeter;
