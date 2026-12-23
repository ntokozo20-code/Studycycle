import { BookOpen, Trash2, Minus, Plus } from "lucide-react";

function CartItem({ item, onRemove, onQuantityChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 bg-white border border-gray-100 rounded-2xl p-4">

      {/* Product Image */}
      <div className="relative w-full sm:w-28 h-28 bg-purple-50 rounded-xl flex items-center justify-center overflow-hidden">
        <BookOpen size={36} className="absolute text-purple-300" />
        {item.image && (
          <img
            src={item.image}
            alt={item.name}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
            className="relative w-full h-full object-cover"
          />
        )}
      </div>

      {/* Product Information */}
      <div className="flex-1">
        <div className="flex justify-between gap-3">
          <div>
            <h3 className="font-semibold text-gray-900">
              {item.name}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Seller: {item.seller}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              {item.condition}
            </p>
          </div>

          <button
            onClick={() => onRemove(item.id)}
            className="text-gray-400 hover:text-red-500 transition"
            aria-label="Remove item"
          >
            <Trash2 size={18} />
          </button>
        </div>

        {/* Price and Quantity */}
        <div className="flex items-center justify-between mt-5">
          <span className="font-bold text-purple-700">
            R{item.price}
          </span>

          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                onQuantityChange(item.id, Math.max(1, item.quantity - 1))
              }
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100"
              aria-label="Decrease quantity"
            >
              <Minus size={15} />
            </button>

            <span className="text-sm font-medium">
              {item.quantity}
            </span>

            <button
              onClick={() =>
                onQuantityChange(item.id, item.quantity + 1)
              }
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100"
              aria-label="Increase quantity"
            >
              <Plus size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
