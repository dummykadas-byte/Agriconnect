import { Link } from 'react-router-dom';
import { Plus, Package, TrendingUp, CloudSun, MapPin, IndianRupee } from 'lucide-react';

export default function Dashboard() {
  const recentOrders = [
    { id: 'ORD-001', crop: 'Wheat', quantity: '50 Quintals', buyer: 'AgriCorp Ltd', status: 'Pending', date: '2023-10-25' },
    { id: 'ORD-002', crop: 'Soybean', quantity: '20 Quintals', buyer: 'Ramesh Traders', status: 'Completed', date: '2023-10-22' },
    { id: 'ORD-003', crop: 'Cotton', quantity: '10 Quintals', buyer: 'Textile Hub', status: 'In Transit', date: '2023-10-20' },
  ];

  const marketPrices = [
    { crop: 'Wheat', price: '₹2,200', trend: '+2.5%' },
    { crop: 'Soybean', price: '₹4,500', trend: '-1.2%' },
    { crop: 'Cotton', price: '₹6,800', trend: '+5.0%' },
    { crop: 'Maize', price: '₹1,800', trend: '0.0%' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-earth-900">Farmer Dashboard</h1>
          <p className="text-earth-600">Welcome back, Ramesh! Here's your farm overview.</p>
        </div>
        <Link
          to="/add-product"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-earth-600 hover:bg-earth-700 text-white rounded-xl font-medium transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Add New Crop
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-2xl border border-earth-100 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-earth-50 rounded-lg">
                  <Package className="w-5 h-5 text-earth-600" />
                </div>
                <h3 className="font-medium text-earth-600">Active Listings</h3>
              </div>
              <div className="text-3xl font-heading font-bold text-earth-900">4</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-earth-100 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-earth-50 rounded-lg">
                  <IndianRupee className="w-5 h-5 text-earth-600" />
                </div>
                <h3 className="font-medium text-earth-600">Total Sales</h3>
              </div>
              <div className="text-3xl font-heading font-bold text-earth-900">₹1.2L</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-earth-100 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-earth-50 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-earth-600" />
                </div>
                <h3 className="font-medium text-earth-600">Profile Views</h3>
              </div>
              <div className="text-3xl font-heading font-bold text-earth-900">128</div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-2xl border border-earth-100 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-earth-100 flex justify-between items-center">
              <h2 className="text-lg font-heading font-semibold text-earth-900">Recent Orders</h2>
              <button className="text-sm font-medium text-earth-600 hover:text-earth-800">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-earth-50/50 text-earth-600 text-sm">
                    <th className="px-6 py-3 font-medium">Order ID</th>
                    <th className="px-6 py-3 font-medium">Crop</th>
                    <th className="px-6 py-3 font-medium">Buyer</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-earth-100 text-sm">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-earth-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-earth-900">{order.id}</td>
                      <td className="px-6 py-4 text-earth-700">{order.crop} ({order.quantity})</td>
                      <td className="px-6 py-4 text-earth-700">{order.buyer}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Weather Widget */}
          <div className="bg-gradient-to-br from-earth-500 to-earth-700 rounded-2xl p-6 text-white shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-earth-200" />
                <span className="font-medium">Pune, Maharashtra</span>
              </div>
              <CloudSun className="w-8 h-8 text-accent-500" />
            </div>
            <div className="mb-4">
              <div className="text-4xl font-heading font-bold mb-1">28°C</div>
              <div className="text-earth-100">Partly Cloudy</div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm border-t border-earth-400/30 pt-4">
              <div>
                <div className="text-earth-200">Humidity</div>
                <div className="font-medium">65%</div>
              </div>
              <div>
                <div className="text-earth-200">Wind</div>
                <div className="font-medium">12 km/h</div>
              </div>
            </div>
          </div>

          {/* Market Prices */}
          <div className="bg-white rounded-2xl border border-earth-100 shadow-sm p-6">
            <h2 className="text-lg font-heading font-semibold text-earth-900 mb-4">Current Market Prices</h2>
            <div className="space-y-4">
              {marketPrices.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-earth-700 font-medium">{item.crop}</span>
                  <div className="text-right">
                    <div className="text-earth-900 font-medium">{item.price}/q</div>
                    <div className={`text-xs font-medium ${
                      item.trend.startsWith('+') ? 'text-green-600' :
                      item.trend.startsWith('-') ? 'text-red-600' : 'text-earth-500'
                    }`}>
                      {item.trend}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-sm font-medium text-earth-600 bg-earth-50 rounded-lg hover:bg-earth-100 transition-colors">
              View Detailed Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
