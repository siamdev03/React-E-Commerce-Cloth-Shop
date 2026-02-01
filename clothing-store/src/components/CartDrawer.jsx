import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = ({ onCheckout }) => {
  const { cart, isCartOpen, toggleCart, cartCount, updateQuantity, removeFromCart } = useCart();
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]" onClick={toggleCart} />
      )}

      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[110] shadow-2xl transform transition-transform duration-500 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-xl font-bold">Your Bag ({cartCount})</h2>
            <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <ShoppingBag size={48} className="mb-4 opacity-20" />
                <p>Your bag is empty</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.image} className="w-20 h-24 object-cover rounded-lg" alt={item.name} />
                  <div className="flex-1">
                    <div className="flex justify-between font-bold text-sm">
                      <h3>{item.name}</h3>
                      <button onClick={() => removeFromCart(item.id)}><Trash2 size={14} className="text-gray-300 hover:text-red-500" /></button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">${item.price}</p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border rounded-lg">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 px-2"><Minus size={12} /></button>
                        <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 px-2"><Plus size={12} /></button>
                      </div>
                      <p className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t bg-gray-50 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Subtotal</span>
                <span className="text-xl font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => {
                  toggleCart(); // Close drawer
                  onCheckout(); // Switch App view to Checkout
                }}
                className="w-full bg-black text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all active:scale-[0.98]"
              >
                PROCEED TO CHECKOUT
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;