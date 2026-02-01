import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Package, Calendar, ArrowLeft, Truck, CheckCircle2, 
  Box, Download, Navigation, X, Printer, MapPin, Star, Send 
} from 'lucide-react';

// --- SUB-COMPONENT 1: INVOICE MODAL ---
const InvoiceModal = ({ order, onClose }) => {
  if (!order) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm print:bg-white">
      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] print:shadow-none">
        <div className="p-6 border-b flex justify-between items-center bg-gray-50 print:hidden">
          <span className="font-bold text-xs uppercase tracking-widest">Order Receipt</span>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-xl text-xs font-bold"><Printer size={14} /> Print PDF</button>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full"><X size={20} /></button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-10" id="printable-invoice">
          <div className="flex justify-between mb-12">
            <h1 className="text-2xl font-black italic">THREAD & CO.</h1>
            <div className="text-right text-xs text-gray-500 uppercase font-bold tracking-widest">
              <p>Invoice: {order.id}</p>
              <p>{order.date}</p>
            </div>
          </div>
          <table className="w-full mb-10 text-sm">
            <thead className="border-b-2 border-black">
              <tr><th className="py-4 text-left">Items</th><th className="py-4 text-center">Qty</th><th className="py-4 text-right">Total</th></tr>
            </thead>
            <tbody>
              {order.items.map((item, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-4 font-bold">{item.name}</td>
                  <td className="py-4 text-center">{item.quantity}</td>
                  <td className="py-4 text-right">${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-right font-black text-xl border-t-2 border-black pt-4">Total: ${order.total.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
};

// --- SUB-COMPONENT 2: TRACKING MODAL ---
const TrackingModal = ({ order, onClose }) => {
  if (!order) return null;
  const progress = order.status === 'Processing' ? 20 : order.status === 'Shipped' ? 65 : 100;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="p-6 flex justify-between items-center border-b border-gray-50">
          <h3 className="font-black uppercase tracking-tighter text-sm">Live Tracker</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full"><X size={20} /></button>
        </div>
        <div className="relative h-48 bg-slate-50">
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full px-12 relative">
                    <div className="h-1 bg-gray-200 w-full rounded-full"></div>
                    <div className="h-1 bg-blue-500 rounded-full absolute top-0 left-12 transition-all duration-[2000ms]" style={{ width: `${progress - 10}%` }}></div>
                    <div className="absolute top-1/2 -translate-y-1/2 transition-all duration-[2000ms]" style={{ left: `${progress}%` }}>
                        <Truck className="text-blue-600 bg-white p-1 rounded-full shadow-lg" size={32} />
                    </div>
                </div>
            </div>
        </div>
        <div className="p-8"><button onClick={onClose} className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase">Close</button></div>
      </div>
    </div>
  );
};

// --- SUB-COMPONENT 3: REVIEW MODAL ---
const ReviewModal = ({ item, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  const handleConfirm = () => {
    if (rating === 0) return alert("Please select a rating");
    onSubmit(item.id, rating, comment);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-black uppercase tracking-tighter text-xl">Rate Item</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full"><X size={20} /></button>
        </div>
        <div className="flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-2xl">
          <img src={item.image} className="w-16 h-20 object-cover rounded-xl" alt="" />
          <p className="font-bold text-sm">{item.name}</p>
        </div>
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} size={32} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} onClick={() => setRating(s)} fill={(hover || rating) >= s ? "#EAB308" : "none"} className={(hover || rating) >= s ? "text-yellow-500" : "text-gray-200"} />
          ))}
        </div>
        <textarea placeholder="Your feedback..." className="w-full p-4 bg-gray-50 border-none rounded-2xl mb-6 h-24" value={comment} onChange={(e) => setComment(e.target.value)} />
        <button onClick={handleConfirm} className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase">Submit</button>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
const OrdersPage = ({ onBack }) => {
  const { orders } = useAuth();
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [reviewItem, setReviewItem] = useState(null);
  const [reviews, setReviews] = useState({});

  const handleReviewSubmit = (itemId, rating, comment) => {
    setReviews(prev => ({ ...prev, [itemId]: rating }));
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case 'Processing': return { width: 'w-1/3', color: 'bg-amber-500', text: 'text-amber-600', bg: 'bg-amber-50' };
      case 'Shipped': return { width: 'w-2/3', color: 'bg-blue-500', text: 'text-blue-600', bg: 'bg-blue-50' };
      case 'Delivered': return { width: 'w-full', color: 'bg-green-500', text: 'text-green-600', bg: 'bg-green-50' };
      default: return { width: 'w-0', color: 'bg-gray-200', text: 'text-gray-400', bg: 'bg-gray-50' };
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      {selectedInvoice && <InvoiceModal order={selectedInvoice} onClose={() => setSelectedInvoice(null)} />}
      {trackingOrder && <TrackingModal order={trackingOrder} onClose={() => setTrackingOrder(null)} />}
      {reviewItem && <ReviewModal item={reviewItem} onClose={() => setReviewItem(null)} onSubmit={handleReviewSubmit} />}

      <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-black mb-10 font-bold text-xs uppercase tracking-widest transition-all">
        <ArrowLeft size={16} /> Back to Store
      </button>

      <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-10">Order History</h2>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-[3rem]">
          <Package className="mx-auto text-gray-300 mb-4" size={48} />
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No orders found</p>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => {
            const config = getStatusConfig(order.status);
            return (
              <div key={order.id} className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                  <div className="flex items-center gap-4">
                    <div className={`p-4 rounded-2xl ${config.bg} ${config.text}`}>
                      {order.status === 'Processing' ? <Box size={24}/> : order.status === 'Shipped' ? <Truck size={24}/> : <CheckCircle2 size={24}/>}
                    </div>
                    <div>
                      <h4 className="font-black text-lg tracking-tight uppercase">{order.id}</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{order.date}</p>
                    </div>
                  </div>
                  <div className="flex flex-col md:items-end gap-2">
                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border ${config.bg} ${config.text} border-current`}>
                      {order.status}
                    </span>
                    <div className="flex gap-4">
                      <button onClick={() => setSelectedInvoice(order)} className="text-[10px] font-black uppercase text-gray-400 hover:text-black transition-colors flex items-center gap-1"><Download size={12}/> Invoice</button>
                      <button onClick={() => setTrackingOrder(order)} className="text-[10px] font-black uppercase text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1"><Navigation size={12}/> Track</button>
                    </div>
                  </div>
                </div>

                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mb-8">
                  <div className={`h-full ${config.color} transition-all duration-[1500ms] ${config.width}`} />
                </div>

                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img src={item.image} className="h-14 w-12 object-cover rounded-lg" alt="" />
                        <div>
                          <p className="text-sm font-bold">{item.name}</p>
                          <p className="text-[10px] text-gray-400">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      {order.status === 'Delivered' && (
                        reviews[item.id] ? (
                          <div className="flex text-yellow-500">
                            {[...Array(reviews[item.id])].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                          </div>
                        ) : (
                          <button onClick={() => setReviewItem(item)} className="text-[10px] font-black uppercase px-3 py-1 bg-gray-100 rounded-full">Rate</button>
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;