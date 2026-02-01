import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

const ProductCard = ({ product, onView }) => {
  const { addToCart } = useCart();

  return (
    <div className="group">
      <div 
        onClick={onView}
        className="relative overflow-hidden bg-gray-100 rounded-2xl aspect-[3/4] cursor-zoom-in"
      >
        <img 
          src={product.image} 
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Quick Add Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation(); // Stops the modal from opening
            addToCart(product);
          }}
          className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="mt-4 flex justify-between items-start cursor-pointer" onClick={onView}>
        <div>
          <h3 className="text-sm font-semibold text-gray-900">{product.name}</h3>
          <p className="text-xs text-gray-500 mt-1">{product.category}</p>
        </div>
        <p className="text-sm font-bold text-gray-900">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;