import { AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { cn } from '../lib/utils';

const AlertPanel = ({ alerts }) => {
    if (!alerts || alerts.length === 0) {
        return (
            <div className="glass p-6 rounded-2xl text-center py-12">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Info className="text-green-500" />
                </div>
                <h3 className="text-gray-800 font-medium">All Systems Normal</h3>
                <p className="text-gray-500 text-sm mt-1">No active alerts detected across zones.</p>
            </div>
        );
    }

    return (
        <div className="glass p-6 rounded-2xl">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <AlertCircle className="text-red-500" />
                Active Alerts
            </h3>
            <div className="space-y-3">
                {alerts.map((alert, index) => (
                    <div
                        key={index}
                        className={cn(
                            "flex gap-3 p-3 rounded-xl border",
                            alert.type === 'Critical' ? "bg-red-50 border-red-100" : "bg-yellow-50 border-yellow-100"
                        )}
                    >
                        <AlertTriangle
                            size={20}
                            className={cn(
                                "shrink-0 mt-0.5",
                                alert.type === 'Critical' ? "text-red-500" : "text-yellow-600"
                            )}
                        />
                        <div>
                            <h4 className={cn(
                                "text-sm font-bold",
                                alert.type === 'Critical' ? "text-red-800" : "text-yellow-800"
                            )}>
                                {alert.title}
                            </h4>
                            <p className={cn(
                                "text-xs mt-1",
                                alert.type === 'Critical' ? "text-red-600" : "text-yellow-700"
                            )}>
                                {alert.message}
                            </p>
                            <p className="text-[10px] text-gray-400 mt-2 font-medium">
                                {alert.time}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AlertPanel;
