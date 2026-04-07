import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#f97316', '#6366f1'];

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass p-3 rounded-lg border border-gray-100 shadow-lg">
                <p className="font-semibold text-gray-700">{payload[0].name}</p>
                <p className="text-sm" style={{ color: payload[0].payload.fill }}>
                    Usage: <span className="font-bold">{payload[0].value} L</span>
                </p>
            </div>
        );
    }
    return null;
};

const PieChartWidget = ({ data }) => {
    if (!data || data.length === 0) return <div className="text-slate-500 text-sm">No data available</div>;

    // Filter out zero distribution to keep chart clean
    const activeData = data.filter(item => item.value > 0);

    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={activeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        nameKey="name"
                        stroke="none"
                    >
                        {activeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend 
                        verticalAlign="bottom" 
                        height={36} 
                        iconType="circle"
                        wrapperStyle={{ fontSize: '12px', color: '#64748b' }} 
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PieChartWidget;
