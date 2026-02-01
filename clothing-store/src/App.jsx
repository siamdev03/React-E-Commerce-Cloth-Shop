import { useState } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import AuthModal from './components/AuthModal';
import CheckoutPage from './components/CheckoutPage';
import OrdersPage from './components/OrdersPage'; // Import Orders
import Footer from './components/Footer';
import { products } from './data/products';

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  
  // NAVIGATION STATE: 'store' | 'checkout' | 'orders'
  const [view, setView] = useState('store');

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Global Components */}
      <CartDrawer onCheckout={() => setView('checkout')} />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}

      {/* Navbar - Pass setView so user can navigate to Orders */}
      <Navbar 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenOrders={() => setView('orders')}
        onGoHome={() => setView('store')}
      />
      
      <main className="flex-grow">
        {view === 'checkout' && (
          <CheckoutPage onCancel={() => setView('store')} />
        ) || view === 'orders' && (
          <OrdersPage onBack={() => setView('store')} />
        ) || (
          <div className="max-w-7xl mx-auto px-4 py-12">
            <header className="mb-12">
              <h2 className="text-4xl font-black tracking-tight uppercase italic">Summer '26</h2>
              <div className="flex space-x-2 mt-6 overflow-x-auto pb-2 scrollbar-hide">
                {["All", "Shirts", "Pants", "Outerwear","Dress","Bottoms"].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all ${
                      activeCategory === cat ? "bg-black text-white" : "bg-white text-gray-400 hover:border-black hover:text-black"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onView={() => setSelectedProduct(product)} />
              ))}
            </div>
          </div>
        )}
      </main>

      {view === 'store' && <Footer />}
    </div>
  );
}

export default App;