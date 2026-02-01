import { X, ShoppingBag, Truck, RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const ProductModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('M');
  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-black/70 backdrop-blur-md">
      <div className="bg-white w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row max-h-[95vh]">
        
        {/* Close Icon */}
        <button 
          onClick={onClose} 
          className="absolute right-6 top-6 z-10 p-2 bg-white/80 hover:bg-white rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        {/* Product Image Area */}
        <div className="md:w-3/5 bg-gray-100 h-[400px] md:h-auto">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Product Info Area */}
        <div className="md:w-2/5 p-8 md:p-12 flex flex-col justify-center">
          <header>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">{product.category}</span>
            <h2 className="text-3xl font-bold mt-2 text-gray-900">{product.name}</h2>
            <p className="text-2xl mt-4 font-light text-gray-600">${product.price.toFixed(2)}</p>
          </header>

          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-bold uppercase">Select Size</span>
              <span className="text-xs text-gray-400 underline cursor-pointer">Size Guide</span>
            </div>
            <div className="flex gap-3">
              {sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`flex-1 h-12 border-2 text-sm font-bold transition-all ${
                    selectedSize === size 
                    ? 'border-black bg-black text-white' 
                    : 'border-gray-100 hover:border-gray-300 text-gray-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => {
              addToCart({ ...product, size: selectedSize });
              onClose();
            }}
            className="w-full bg-black text-white py-5 mt-10 font-bold flex items-center justify-center gap-3 hover:bg-gray-800 transition-colors shadow-xl active:scale-[0.98]"
          >
            <ShoppingBag size={20} />
            ADD TO BAG
          </button>

          {/* Value Props */}
          <div className="mt-10 space-y-4 border-t pt-8">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <Truck size={18} className="text-gray-900" />
              <span>Complimentary shipping on orders over $150</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <RotateCcw size={18} className="text-gray-900" />
              <span>30-day hassle-free returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;