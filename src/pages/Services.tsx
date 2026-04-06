import { Tractor, FlaskConical, Truck, Phone } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Equipment Rental',
      icon: <Tractor className="w-8 h-8 text-earth-600" />,
      description: 'Rent tractors, harvesters, and other heavy machinery on an hourly or daily basis from verified local providers.',
      providers: 45,
      startingPrice: '₹500/hr'
    },
    {
      id: 2,
      title: 'Soil Testing',
      icon: <FlaskConical className="w-8 h-8 text-earth-600" />,
      description: 'Get comprehensive soil health reports and personalized fertilizer recommendations from certified labs.',
      providers: 12,
      startingPrice: '₹300/sample'
    },
    {
      id: 3,
      title: 'Transport & Logistics',
      icon: <Truck className="w-8 h-8 text-earth-600" />,
      description: 'Reliable transport services to move your produce safely from farm to market or buyer location.',
      providers: 89,
      startingPrice: '₹15/km'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-earth-900 mb-4">Agricultural Services</h1>
        <p className="text-earth-600 text-lg">Everything you need to support your farming operations, provided by trusted partners.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service) => (
          <div key={service.id} className="bg-white rounded-2xl border border-earth-100 shadow-sm hover:shadow-md transition-shadow p-8 flex flex-col h-full">
            <div className="w-16 h-16 bg-earth-50 rounded-2xl flex items-center justify-center mb-6">
              {service.icon}
            </div>
            
            <h3 className="text-xl font-heading font-semibold text-earth-900 mb-3">{service.title}</h3>
            <p className="text-earth-600 mb-6 flex-grow">{service.description}</p>
            
            <div className="pt-6 border-t border-earth-100 mt-auto">
              <div className="flex justify-between items-center mb-6">
                <div className="text-sm">
                  <span className="text-earth-500 block">Available Providers</span>
                  <span className="font-medium text-earth-900">{service.providers}+ Active</span>
                </div>
                <div className="text-sm text-right">
                  <span className="text-earth-500 block">Starting from</span>
                  <span className="font-medium text-earth-900">{service.startingPrice}</span>
                </div>
              </div>
              
              <button className="w-full flex items-center justify-center gap-2 py-3 bg-earth-600 hover:bg-earth-700 text-white rounded-xl font-medium transition-colors shadow-sm">
                <Phone className="w-4 h-4" />
                Find Providers
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-20 bg-earth-50 rounded-3xl p-8 md:p-12 text-center border border-earth-100">
        <h2 className="text-2xl font-heading font-bold text-earth-900 mb-4">Are you a service provider?</h2>
        <p className="text-earth-600 mb-8 max-w-2xl mx-auto">Join our network to offer your equipment, transport, or testing services to thousands of farmers in your region.</p>
        <button className="px-8 py-3 bg-white border border-earth-200 hover:bg-earth-100 text-earth-800 rounded-xl font-medium transition-colors">
          Register as Provider
        </button>
      </div>
    </div>
  );
}
