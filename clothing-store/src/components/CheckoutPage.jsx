import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, CreditCard, CheckCircle, ShieldCheck, Truck } from 'lucide-react';

const CheckoutPage = ({ onCancel }) => {
  const { cart, clearCart } = useCart();
  const { addOrderToHistory } = useAuth();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = 10.00;
  const total = subtotal + shipping;

  const handlePayment = () => {
    setIsProcessing(true);

    // 1. Capture current cart data in a local variable 
    // This prevents "empty" orders if state clears too fast
    const finalOrderItems = [...cart];
    const finalTotal = total;

    // 2. Simulate a payment delay
    setTimeout(() => {
      // 3. Save to History first
      addOrderToHistory(finalOrderItems, finalTotal);
      
      // 4. Then clear the cart and move to success
      clearCart();
      setIsProcessing(false);
      setStep(3);
    }, 2000);
  };

  if (step === 3) {
    return (
      <div className="max-w-md mx-auto py-24 text-center px-4 animate-in zoom-in duration-500">
        <div className="inline-flex p-5 bg-green-100 text-green-600 rounded-full mb-8 shadow-inner">
          <CheckCircle size={60} />
        </div>
        <h2 className="text-4xl font-black tracking-tight mb-4">ORDER CONFIRMED</h2>
        <p className="text-gray-500 mb-10 leading-relaxed">
          Your payment was successful. We've cleared your bag and added this to your <strong>Order History</strong>.
        </p>
        <button 
          onClick={onCancel} 
          className="w-full bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-xl active:scale-95"
        >
          CONTINUE SHOPPING
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-16 animate-in fade-in duration-700">
      
      {/* Left Column: Form Steps */}
      <div className="flex-1 max-w-2xl">
        <button onClick={onCancel} className="flex items-center gap-2 text-gray-400 hover:text-black mb-10 font-bold text-xs uppercase tracking-widest transition-colors">
          <ArrowLeft size={16} /> Back to store
        </button>

        <div className="flex items-center gap-6 mb-12">
          <div className={`flex items-center gap-3 ${step >= 1 ? 'text-black' : 'text-gray-300'}`}>
            <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold ${step >= 1 ? 'border-black bg-black text-white' : 'border-gray-200'}`}>1</span>
            <span className="text-xs uppercase font-black tracking-widest">Shipping</span>
          </div>
          <div className="h-[1px] w-12 bg-gray-200" />
          <div className={`flex items-center gap-3 ${step >= 2 ? 'text-black' : 'text-gray-300'}`}>
            <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold ${step >= 2 ? 'border-black bg-black text-white' : 'border-gray-200'}`}>2</span>
            <span className="text-xs uppercase font-black tracking-widest">Payment</span>
          </div>
        </div>

        {step === 1 ? (
          <div className="space-y-8 animate-in slide-in-from-left-4">
            <h2 className="text-3xl font-black uppercase italic italic tracking-tighter">Shipping Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-black transition-all" />
              <input type="text" placeholder="Last Name" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-black transition-all" />
            </div>
            <input type="text" placeholder="Full Address" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-black transition-all" />
            <button 
              onClick={() => setStep(2)}
              className="w-full bg-black text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-gray-900 transition-all shadow-lg active:scale-[0.99]"
            >
              Continue to Payment
            </button>
          </div>
        ) : (
          <div className="space-y-8 animate-in slide-in-from-right-4">
            <h2 className="text-3xl font-black uppercase italic tracking-tighter">Payment Method</h2>
            <div className="p-6 border-2 border-black rounded-3xl bg-gray-50/50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-black p-2 rounded-lg text-white"><CreditCard size={20} /></div>
                <div>
                  <p className="font-bold text-sm">Secure Card Payment</p>
                  <p className="text-xs text-gray-500">All transactions are encrypted</p>
                </div>
              </div>
              <ShieldCheck className="text-green-500" />
            </div>
            <div className="space-y-4">
              <input type="text" placeholder="Card Number" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-black transition-all" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="MM/YY" className="p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-black" />
                <input type="text" placeholder="CVC" className="p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-black" />
              </div>
            </div>
            <button 
              onClick={handlePayment}
              disabled={isProcessing}
              className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-3 ${isProcessing ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-900 active:scale-[0.99]'}`}
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                `Complete Purchase — $${total.toFixed(2)}`
              )}
            </button>
          </div>
        )}
      </div>

      {/* Right Column: Order Summary */}
      <div className="lg:w-[450px]">
        <div className="bg-gray-50 rounded-[2rem] p-8 md:p-10 sticky top-32">
          <h3 className="text-xl font-black uppercase tracking-widest mb-8">Order Summary</h3>
          
          <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {cart.map(item => (
              <div key={item.id} className="flex gap-4">
                <div className="w-16 h-20 bg-white rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                  <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold leading-tight">{item.name}</h4>
                    <span className="text-sm font-bold ml-4">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-tighter">Qty: {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-8 space-y-4">
            <div className="flex justify-between text-sm text-gray-500 font-medium">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500 font-medium">
              <span className="flex items-center gap-2">Shipping <Truck size={14} /></span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-2xl font-black pt-4 border-t border-gray-100 mt-4">
              <span>Total</span>
              <span className="tracking-tighter">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;