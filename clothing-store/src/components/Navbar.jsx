import { ShoppingCart, Search, User, LogOut, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ searchQuery, setSearchQuery, onOpenAuth, onOpenOrders, onGoHome }) => {
  const { cartCount, toggleCart } = useCart();
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-40 flex justify-between items-center p-4 md:p-6 bg-white/90 backdrop-blur-md border-b border-gray-100">
      {/* Brand Logo - Click to go home */}
      <h1 
        onClick={onGoHome}
        className="text-xl md:text-2xl font-black tracking-tighter cursor-pointer hover:opacity-80 transition-opacity"
      >
        THREAD & CO.
      </h1>

      {/* Search Bar - Hidden on mobile */}
      <div className="hidden md:flex flex-1 max-w-md mx-8">
        <div className="relative w-full group">
          <Search 
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" 
            size={18} 
          />
          <input 
            type="text"
            placeholder="Search our collection..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-100 border-none rounded-full py-2.5 pl-11 pr-10 focus:ring-2 focus:ring-black/5 transition-all text-sm"
          />
        </div>
      </div>

      {/* Right Side Icons */}
      <div className="flex space-x-3 md:space-x-6 items-center">
        {user ? (
          <div className="flex items-center gap-2 md:gap-4">
            {/* Orders Link */}
            <button 
              onClick={onOpenOrders}
              className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-xl transition-colors text-xs font-bold uppercase tracking-widest text-gray-600"
            >
              <Package size={18} />
              <span className="hidden lg:block">My Orders</span>
            </button>

            {/* User Profile / Logout */}
            <div className="h-8 w-[1px] bg-gray-200 hidden sm:block"></div>
            
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter leading-none">Logged in as</p>
                <p className="text-xs font-bold text-black">{user.name}</p>
              </div>
              <button 
                onClick={logout}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={onOpenAuth}
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-all active:scale-95"
          >
            <User size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Login</span>
          </button>
        )}
        
        {/* Shopping Cart Toggle */}
        <div 
          className="relative cursor-pointer p-2 hover:bg-gray-100 rounded-full transition-colors group" 
          onClick={toggleCart}
        >
          <ShoppingCart size={22} className="group-hover:scale-110 transition-transform" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-black text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;