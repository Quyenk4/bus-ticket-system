import React from 'react';
import { Star, Quote } from 'lucide-react';

const CustomerReviewCard = ({ name, route, review, rating, delay }) => {
  return (
    <div 
      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 group relative"
    >
      <div className="absolute top-6 right-6 opacity-5 text-primary group-hover:scale-110 group-hover:opacity-10 transition-all duration-500">
        <Quote className="w-16 h-16" />
      </div>

      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} 
          />
        ))}
      </div>

      <p className="text-gray-600 font-medium leading-relaxed mb-8 relative z-10 italic">
        "{review}"
      </p>

      <div className="flex items-center gap-4 mt-auto">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center font-black text-primary border border-white shadow-sm">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-gray-900">{name}</h4>
          <p className="text-sm text-gray-400 font-medium">{route}</p>
        </div>
      </div>
    </div>
  );
};

export default CustomerReviewCard;
