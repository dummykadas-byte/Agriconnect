import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

export default function AddProduct() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleNext = () => setStep((s) => Math.min(s + 1, 4));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy submit
    navigate('/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-earth-900 mb-2">Add New Listing</h1>
        <p className="text-earth-600">List your produce on the marketplace in a few simple steps.</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-earth-100 rounded-full -z-10"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-earth-500 rounded-full -z-10 transition-all duration-300"
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          ></div>
          
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                step >= i ? 'bg-earth-600 text-white' : 'bg-earth-100 text-earth-400'
              }`}
            >
              {step > i ? <CheckCircle2 className="w-5 h-5" /> : i}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs font-medium text-earth-500 mt-2 px-1">
          <span>Details</span>
          <span>Pricing</span>
          <span>Images</span>
          <span>Review</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-earth-100 p-6 md:p-8">
        <form onSubmit={step === 4 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
          
          {/* Step 1: Details */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-xl font-heading font-semibold text-earth-900">Crop Details</h2>
              <div>
                <label className="block text-sm font-medium text-earth-800 mb-2">Crop Category</label>
                <select className="w-full border-earth-200 rounded-xl focus:ring-earth-500 focus:border-earth-500 py-2.5">
                  <option>Select category...</option>
                  <option>Grains</option>
                  <option>Vegetables</option>
                  <option>Fruits</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-earth-800 mb-2">Crop Name</label>
                <input type="text" className="w-full border-earth-200 rounded-xl focus:ring-earth-500 focus:border-earth-500 py-2.5" placeholder="e.g., Organic Wheat" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-earth-800 mb-2">Quantity</label>
                  <input type="number" className="w-full border-earth-200 rounded-xl focus:ring-earth-500 focus:border-earth-500 py-2.5" placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-earth-800 mb-2">Unit</label>
                  <select className="w-full border-earth-200 rounded-xl focus:ring-earth-500 focus:border-earth-500 py-2.5">
                    <option>Quintal</option>
                    <option>Ton</option>
                    <option>Kg</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Pricing */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-xl font-heading font-semibold text-earth-900">Pricing & Location</h2>
              <div>
                <label className="block text-sm font-medium text-earth-800 mb-2">Expected Price (per unit)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-earth-500">₹</span>
                  </div>
                  <input type="number" className="w-full pl-8 border-earth-200 rounded-xl focus:ring-earth-500 focus:border-earth-500 py-2.5" placeholder="0.00" />
                </div>
                <p className="text-xs text-earth-500 mt-2">Current market average: ₹2,200/Quintal</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-earth-800 mb-2">Pickup Location</label>
                <input type="text" className="w-full border-earth-200 rounded-xl focus:ring-earth-500 focus:border-earth-500 py-2.5" placeholder="Farm address or village name" />
              </div>
            </div>
          )}

          {/* Step 3: Images */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-xl font-heading font-semibold text-earth-900">Upload Images</h2>
              <p className="text-sm text-earth-600">Clear images help buyers make quicker decisions.</p>
              
              <div className="border-2 border-dashed border-earth-200 rounded-2xl p-8 text-center hover:bg-earth-50 transition-colors cursor-pointer">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-earth-100 mb-4">
                  <Upload className="w-6 h-6 text-earth-600" />
                </div>
                <div className="text-sm font-medium text-earth-900 mb-1">Click to upload or drag and drop</div>
                <div className="text-xs text-earth-500">PNG, JPG up to 5MB</div>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-xl font-heading font-semibold text-earth-900">Review Listing</h2>
              
              <div className="bg-earth-50 rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-earth-500 mb-1">Crop Name</div>
                    <div className="font-medium text-earth-900">Organic Wheat</div>
                  </div>
                  <div>
                    <div className="text-earth-500 mb-1">Category</div>
                    <div className="font-medium text-earth-900">Grains</div>
                  </div>
                  <div>
                    <div className="text-earth-500 mb-1">Quantity</div>
                    <div className="font-medium text-earth-900">50 Quintal</div>
                  </div>
                  <div>
                    <div className="text-earth-500 mb-1">Price</div>
                    <div className="font-medium text-earth-900">₹2,300 / Quintal</div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-earth-500 mb-1">Location</div>
                    <div className="font-medium text-earth-900">Pune, Maharashtra</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-earth-100">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-colors ${
                step === 1 ? 'text-earth-300 cursor-not-allowed' : 'text-earth-700 hover:bg-earth-50'
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 bg-earth-600 hover:bg-earth-700 text-white text-sm font-medium rounded-xl transition-colors shadow-sm"
            >
              {step === 4 ? 'Publish Listing' : 'Continue'} {step !== 4 && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
