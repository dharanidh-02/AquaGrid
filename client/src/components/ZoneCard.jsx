import { Droplets, Users, Activity, MoreVertical } from 'lucide-react';
import { cn } from '../lib/utils';

const ZoneCard = ({ zone }) => {
    // Calculate percentage
    const percentage = Math.round((zone.currentLevel / zone.tankCapacity) * 100);

    // Determine status color
    let statusColor = 'bg-green-500';
    if (percentage < 30) statusColor = 'bg-red-500';
    else if (percentage < 60) statusColor = 'bg-yellow-500';

    return (
        <div className="glass p-5 rounded-2xl card-hover relative group">
            <div className="absolute top-4 right-4">
                <button className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
                    <MoreVertical size={20} />
                </button>
            </div>

            <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-lg border border-blue-100">
                    {zone.zoneName.charAt(0)}
                </div>
                <div>
                    <h3 className="font-bold text-gray-800 text-lg">{zone.zoneName}</h3>
                    <p className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-0.5 rounded-full inline-block">
                        {zone.zoneType}
                    </p>
                </div>
            </div>

            <div className="space-y-4">
                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-500">Water Level</span>
                        <span className="font-bold text-gray-700">{percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                            className={cn("h-full rounded-full transition-all duration-500", statusColor)}
                            style={{ width: `${percentage}%` }}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                        <Droplets size={16} className="text-teal-500" />
                        <div>
                            <p className="text-xs text-gray-400">Capacity</p>
                            <p className="font-semibold text-gray-700">{zone.tankCapacity}L</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Users size={16} className="text-indigo-500" />
                        <div>
                            <p className="text-xs text-gray-400">Population</p>
                            <p className="font-semibold text-gray-700">{zone.population}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ZoneCard;
