import { useState } from 'react';
import { Star, X, Send } from 'lucide-react';

const ReviewModal = ({ item, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  const handleConfirm = () => {
    if (rating === 0) return alert("Please select a star rating");
    onSubmit(item.id, rating, comment);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-black uppercase tracking-tighter text-xl">Rate Item</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full"><X size={20} /></button>
        </div>

        <div className="flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-2xl">
          <img src={item.image} className="w-16 h-20 object-cover rounded-xl shadow-sm" alt="" />
          <div>
            <p className="font-bold text-sm">{item.name}</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Share your experience</p>
          </div>
        </div>

        {/* Star Selection */}
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(star)}
              className="transition-transform active:scale-90"
            >
              <Star 
                size={36} 
                fill={(hover || rating) >= star ? "#EAB308" : "none"} 
                className={(hover || rating) >= star ? "text-yellow-500" : "text-gray-200"}
              />
            </button>
          ))}
        </div>

        <textarea 
          placeholder="What did you like or dislike?"
          className="w-full p-4 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-black mb-6 min-h-[100px]"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button 
          onClick={handleConfirm}
          className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gray-900 transition-all"
        >
          <Send size={18} /> Submit Review
        </button>
      </div>
    </div>
  );
};

export default ReviewModal;