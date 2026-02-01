import { X, Truck, MapPin, Navigation } from 'lucide-react';

const TrackingModal = ({ order, onClose }) => {
  if (!order) return null;

  // Mock data for the map simulation
  const progress = order.status === 'Processing' ? 10 : order.status === 'Shipped' ? 60 : 100;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-8 duration-500">
        
        {/* Header */}
        <div className="p-6 flex justify-between items-center border-b border-gray-50">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-xl text-blue-600">
              <Navigation size={20} />
            </div>
            <div>
              <h3 className="font-black uppercase tracking-tighter text-sm">Live Tracking</h3>
              <p className="text-[10px] text-gray-400 font-bold">{order.id}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Mock Map Area */}
        <div className="relative h-64 bg-slate-100 overflow-hidden">
          {/* Decorative Map Grid Lines */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', size: '20px 20px' }}></div>
          
          {/* Mock Road/Path */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
            <path 
              d="M 50 150 Q 150 50 250 150 T 350 50" 
              fill="none" 
              stroke="#e2e8f0" 
              strokeWidth="8" 
              strokeLinecap="round"
            />
            <path 
              d="M 50 150 Q 150 50 250 150 T 350 50" 
              fill="none" 
              stroke="#3b82f6" 
              strokeWidth="8" 
              strokeLinecap="round"
              strokeDasharray="400"
              strokeDashoffset={400 - (4 * progress)}
              className="transition-all duration-[2000ms] ease-out"
            />
          </svg>

          {/* Delivery Point */}
          <div className="absolute top-[40px] right-[40px] text-blue-600">
            <MapPin size={32} fill="currentColor" fillOpacity="0.2" className="animate-bounce" />
          </div>

          {/* Pulsing Truck (Current Location) */}
          <div 
            className="absolute transition-all duration-[2000ms] ease-out flex flex-col items-center"
            style={{ 
                left: `${progress * 0.8 + 5}%`, 
                bottom: `${progress > 80 ? '60%' : '30%'}` 
            }}
          >
            <div className="bg-white p-2 rounded-full shadow-xl border border-blue-50 relative">
                <Truck size={20} className="text-blue-600" />
                <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-20"></div>
            </div>
          </div>
        </div>

        {/* Tracking Details */}
        <div className="p-8 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Estimated Arrival</p>
              <p className="text-xl font-black">24 - 48 Hours</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Current Status</p>
              <p className={`text-sm font-bold ${order.status === 'Delivered' ? 'text-green-600' : 'text-blue-600'}`}>
                {order.status}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 shadow-[0_0_8px_rgba(37,99,235,0.6)]"></div>
              <p className="text-xs font-medium leading-relaxed">
                {order.status === 'Delivered' 
                  ? "Package dropped off at front door." 
                  : order.status === 'Shipped' 
                  ? "In transit - Passing through regional sorting facility." 
                  : "Preparing for carrier pickup."}
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-gray-900 transition-all"
          >
            Close Tracker
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrackingModal;