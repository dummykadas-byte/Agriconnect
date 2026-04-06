import { useState } from 'react';
import { Search, Filter, MapPin, Phone } from 'lucide-react';

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState('');

  const crops = [
    { id: 1, name: 'Organic Wheat', price: '₹2,300', unit: 'Quintal', quantity: '50', location: 'Pune, MH', farmer: 'Ramesh K.', image: 'https://picsum.photos/seed/wheat/400/300' },
    { id: 2, name: 'Fresh Tomatoes', price: '₹1,200', unit: 'Quintal', quantity: '20', location: 'Nashik, MH', farmer: 'Suresh P.', image: 'https://picsum.photos/seed/tomato/400/300' },
    { id: 3, name: 'Basmati Rice', price: '₹4,500', unit: 'Quintal', quantity: '100', location: 'Karnal, HR', farmer: 'Amit S.', image: 'https://picsum.photos/seed/rice/400/300' },
    { id: 4, name: 'Onions', price: '₹1,800', unit: 'Quintal', quantity: '80', location: 'Lasalgaon, MH', farmer: 'Vijay M.', image: 'https://picsum.photos/seed/onion/400/300' },
    { id: 5, name: 'Soybean', price: '₹4,200', unit: 'Quintal', quantity: '40', location: 'Indore, MP', farmer: 'Rahul D.', image: 'https://picsum.photos/seed/soybean/400/300' },
    { id: 6, name: 'Potatoes', price: '₹900', unit: 'Quintal', quantity: '150', location: 'Agra, UP', farmer: 'Kisan L.', image: 'https://picsum.photos/seed/potato/400/300' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-earth-900 mb-4">Marketplace</h1>
        <p className="text-earth-600">Discover fresh produce directly from farmers.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="w-full md:w-64 shrink-0 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-earth-100 shadow-sm">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-earth-100">
              <Filter className="w-5 h-5 text-earth-600" />
              <h2 className="font-heading font-semibold text-earth-900">Filters</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-earth-800 mb-3">Category</h3>
                <div className="space-y-2">
                  {['Grains', 'Vegetables', 'Fruits', 'Spices'].map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-earth-300 text-earth-600 focus:ring-earth-500" />
                      <span className="text-sm text-earth-600">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-earth-800 mb-3">Price Range</h3>
                <input type="range" className="w-full accent-earth-600" />
                <div className="flex justify-between text-xs text-earth-500 mt-2">
                  <span>₹0</span>
                  <span>₹10,000+</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-earth-800 mb-3">Location</h3>
                <select className="w-full text-sm border-earth-200 rounded-lg focus:ring-earth-500 focus:border-earth-500">
                  <option>All Locations</option>
                  <option>Maharashtra</option>
                  <option>Madhya Pradesh</option>
                  <option>Gujarat</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-earth-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-3 border border-earth-200 rounded-xl focus:ring-2 focus:ring-earth-500 focus:border-earth-500 bg-white shadow-sm"
              placeholder="Search crops, farmers, or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {crops.map((crop) => (
              <div key={crop.id} className="bg-white rounded-2xl border border-earth-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                <div className="aspect-[4/3] relative overflow-hidden bg-earth-100">
                  <img 
                    src={crop.image} 
                    alt={crop.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-medium text-earth-800">
                    Verified
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-heading font-semibold text-lg text-earth-900">{crop.name}</h3>
                    <div className="text-right">
                      <div className="font-bold text-earth-700">{crop.price}</div>
                      <div className="text-xs text-earth-500">per {crop.unit}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-earth-600">
                      <MapPin className="w-4 h-4 text-earth-400" />
                      {crop.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-earth-600">
                      <span className="w-4 h-4 rounded-full bg-earth-200 flex items-center justify-center text-[10px] font-bold text-earth-700">F</span>
                      {crop.farmer} • {crop.quantity} {crop.unit}s available
                    </div>
                  </div>

                  <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-earth-50 hover:bg-earth-100 text-earth-700 rounded-xl font-medium transition-colors border border-earth-200">
                    <Phone className="w-4 h-4" />
                    Contact Seller
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
