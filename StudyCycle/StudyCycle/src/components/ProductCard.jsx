import { BookOpen, Heart, MapPin } from "lucide-react";

function ProductCard({
  product,
  onClick,
  isFavorite,
  onToggleFavorite
}) {
  const isRental = product.type === "For Rent";

  const rentalPeriods = {
    day: "/ day",
    week: "/ week",
    month: "/ month",
    semester: "/ semester"
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition duration-300 cursor-pointer group"
    >
      {/* Product Image */}
      <div className="relative h-48 bg-purple-50 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <BookOpen size={52} className="text-purple-300" />
        </div>
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
            className="relative w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        )}

        {/* Listing Type */}
        <span className="absolute top-3 left-3 bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">
          {product.type}
        </span>

        {/* Favourite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          aria-label={isFavorite ? "Remove from favourites" : "Add to favourites"}
          aria-pressed={isFavorite}
          className={`absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm transition ${
            isFavorite ? "text-purple-600" : "hover:text-red-500"
          }`}
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Product Information */}
      <div className="p-4">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">
            {product.name}
          </h3>

          <div className="text-right whitespace-nowrap">
            <span className="text-purple-700 font-bold text-sm">
              R{Number(product.price).toFixed(2)}
            </span>

            {isRental && (
              <p className="text-xs text-gray-500 mt-1">
                {rentalPeriods[product.rental_period] || "Rental"}
              </p>
            )}
          </div>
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
