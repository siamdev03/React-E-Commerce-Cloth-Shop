import { X, Printer, Download } from 'lucide-react';

const InvoiceModal = ({ order, onClose }) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm print:p-0 print:bg-white">
      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] print:shadow-none print:max-h-full print:rounded-none">
        
        {/* Modal Header - Hidden on Print */}
        <div className="p-6 border-b flex justify-between items-center bg-gray-50 print:hidden">
          <h2 className="font-bold">Order Invoice</h2>
          <div className="flex gap-2">
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-800 transition-all"
            >
              <Printer size={16} /> Print / Save PDF
            </button>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Invoice Body */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 print:overflow-visible" id="printable-invoice">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 className="text-2xl font-black tracking-tighter mb-2">THREAD & CO.</h1>
              <p className="text-sm text-gray-500">123 Fashion Ave, Design District<br />New York, NY 10001</p>
            </div>
            <div className="text-right">
              <h3 className="text-lg font-bold uppercase tracking-widest text-gray-400">Invoice</h3>
              <p className="font-mono text-sm">{order.id}</p>
              <p className="text-sm text-gray-500">{order.date}</p>
            </div>
          </div>

          <div className="mb-10">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Bill To:</h4>
            <p className="font-bold">Customer</p>
            <p className="text-sm text-gray-500">Verified Purchase via Thread & Co. Online</p>
          </div>

          <table className="w-full mb-10">
            <thead>
              <tr className="border-b-2 border-black text-left text-xs uppercase tracking-widest">
                <th className="py-4">Description</th>
                <th className="py-4 text-center">Qty</th>
                <th className="py-4 text-right">Price</th>
                <th className="py-4 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {order.items.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-100">
                  <td className="py-4 font-medium">{item.name}</td>
                  <td className="py-4 text-center">{item.quantity}</td>
                  <td className="py-4 text-right">${item.price.toFixed(2)}</td>
                  <td className="py-4 text-right font-bold">${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end">
            <div className="w-full max-w-[200px] space-y-3">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>${(order.total - 10).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Shipping</span>
                <span>$10.00</span>
              </div>
              <div className="flex justify-between text-xl font-black pt-3 border-t-2 border-black">
                <span>Total</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="mt-20 text-center border-t pt-8 text-xs text-gray-400">
            <p>Thank you for shopping with Thread & Co.!</p>
            <p className="mt-1">For returns, please visit threadandco.com/returns within 30 days.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;