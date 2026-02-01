import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('th_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('th_orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // SIMULATION ENGINE: Updates order status automatically
  useEffect(() => {
    const hasPendingOrders = orders.some(o => o.status !== 'Delivered');

    if (hasPendingOrders) {
      const interval = setInterval(() => {
        setOrders(currentOrders => {
          const updated = currentOrders.map(order => {
            if (order.status === 'Processing') return { ...order, status: 'Shipped' };
            if (order.status === 'Shipped') return { ...order, status: 'Delivered' };
            return order;
          });
          
          // Save to local storage so the progress persists
          localStorage.setItem('th_orders', JSON.stringify(updated));
          return updated;
        });
      }, 8000); // Transitions every 8 seconds

      return () => clearInterval(interval);
    }
  }, [orders]);

  const login = (email) => {
    const mockUser = { email, name: email.split('@')[0] };
    setUser(mockUser);
    localStorage.setItem('th_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setOrders([]);
    localStorage.removeItem('th_user');
    localStorage.removeItem('th_orders');
  };

  const addOrderToHistory = (orderItems, total) => {
    const newOrder = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      date: new Date().toLocaleDateString(),
      items: [...orderItems],
      total: total,
      status: 'Processing'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('th_orders', JSON.stringify(updatedOrders));
  };

  return (
    <AuthContext.Provider value={{ user, orders, login, logout, addOrderToHistory }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);