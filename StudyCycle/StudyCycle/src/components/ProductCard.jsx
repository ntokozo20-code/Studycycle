
import { Heart, MapPin } from "lucide-react";

function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition duration-300 cursor-pointer group"
    >
      {/* Product Image */}
      <div className="relative h-48 bg-purple-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />

        {/* Listing Type */}
        <span className="absolute top-3 left-3 bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">
          {product.type}
        </span>

        {/* Favourite Button */}
        <button
          onClick={(e) => e.stopPropagation()}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm hover:text-red-500 transition"
        >
          <Heart size={18} />
        </button>
      </div>

      {/* Product Information */}
      <div className="p-4">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">
            {product.name}
          </h3>

          <span className="text-purple-700 font-bold text-sm whitespace-nowrap">
            R{product.price}
          </span>
        </div>

        <p className="text-xs text-gray-500 mt-2">
          {product.condition}
        </p>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            {product.seller}
          </span>

          <div className="flex items-center gap-1 text-gray-400">
            <MapPin size={13} />
            <span className="text-xs">{product.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
