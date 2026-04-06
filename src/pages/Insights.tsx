import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

export default function Insights() {
  const priceData = [
    { month: 'Jan', wheat: 2100, soybean: 4200 },
    { month: 'Feb', wheat: 2150, soybean: 4100 },
    { month: 'Mar', wheat: 2200, soybean: 4300 },
    { month: 'Apr', wheat: 2180, soybean: 4450 },
    { month: 'May', wheat: 2250, soybean: 4600 },
    { month: 'Jun', wheat: 2300, soybean: 4500 },
  ];

  const demandData = [
    { crop: 'Wheat', demand: 85 },
    { crop: 'Rice', demand: 92 },
    { crop: 'Soybean', demand: 78 },
    { crop: 'Cotton', demand: 65 },
    { crop: 'Maize', demand: 70 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-earth-900 mb-2">Market Insights</h1>
        <p className="text-earth-600">Data-driven trends to help you make better farming decisions.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-earth-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-sm text-earth-500 mb-1">Highest Demand</div>
              <div className="text-xl font-heading font-semibold text-earth-900">Basmati Rice</div>
            </div>
            <div className="p-2 bg-green-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="text-sm text-earth-600">Demand up by 15% this month</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-earth-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-sm text-earth-500 mb-1">Price Drop Alert</div>
              <div className="text-xl font-heading font-semibold text-earth-900">Cotton</div>
            </div>
            <div className="p-2 bg-red-50 rounded-lg">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <div className="text-sm text-earth-600">Expected to fall by 5% next week</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-earth-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-sm text-earth-500 mb-1">Weather Advisory</div>
              <div className="text-xl font-heading font-semibold text-earth-900">Heavy Rain</div>
            </div>
            <div className="p-2 bg-yellow-50 rounded-lg">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
          <div className="text-sm text-earth-600">Expected in Maharashtra region</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Price Trends Chart */}
        <div className="bg-white p-6 rounded-2xl border border-earth-100 shadow-sm">
          <h2 className="text-lg font-heading font-semibold text-earth-900 mb-6">6-Month Price Trends (₹/Quintal)</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4eee4" vertical={false} />
                <XAxis dataKey="month" stroke="#71ab76" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71ab76" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="wheat" name="Wheat" stroke="#4d8e53" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="soybean" name="Soybean" stroke="#ca8a04" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Demand Index Chart */}
        <div className="bg-white p-6 rounded-2xl border border-earth-100 shadow-sm">
          <h2 className="text-lg font-heading font-semibold text-earth-900 mb-6">Current Demand Index</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demandData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4eee4" vertical={false} />
                <XAxis dataKey="crop" stroke="#71ab76" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71ab76" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f4f7f4' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="demand" name="Demand Score" fill="#4d8e53" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
