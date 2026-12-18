
import {
  ArrowLeft,
  Heart,
  MapPin,
  MessageCircle,
  ShieldCheck,
  BookOpen
} from "lucide-react";

import Button from "../components/Buttons";

function ProductDetails({ setCurrentPage }) {
  // Temporary product data
  const product = {
    name: "Introduction to Programming",
    price: 180,
    type: "For Sale",
    category: "Textbooks",
    condition: "Like New",
    seller: "Thabo M.",
    location: "Vanderbijlpark",
    description:
      "A great textbook for students learning programming fundamentals. The book is in excellent condition with very little wear. Perfect for beginners and computer science students.",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=900"
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-10 py-8">

      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => setCurrentPage("Browse")}
          className="flex items-center gap-2 text-gray-500 hover:text-purple-600 mb-8 text-sm font-medium"
        >
          <ArrowLeft size={18} />
          Back to marketplace
        </button>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Product Image */}
          <div className="bg-white rounded-3xl overflow-hidden border border-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 md:h-[500px] object-cover"
            />
          </div>

          {/* Product Information */}
          <div>

            <div className="flex items-center gap-3 mb-4">
              <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-2 rounded-full">
                {product.category}
              </span>

              <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-2 rounded-full">
                {product.type}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            <p className="text-3xl font-bold text-purple-700 mt-5">
              R{product.price}
            </p>

            <div className="mt-6 space-y-3 text-sm text-gray-600">
              <p>
                <span className="font-semibold text-gray-900">
                  Condition:
                </span>{" "}
                {product.condition}
              </p>

              <p className="flex items-center gap-2">
                <MapPin size={17} />
                {product.location}
              </p>
            </div>

            <div className="border-t border-gray-200 my-7"></div>

            {/* Description */}
            <h2 className="font-bold text-gray-900 text-lg">
              About this item
            </h2>

            <p className="text-gray-500 text-sm leading-relaxed mt-3">
              {product.description}
            </p>

            {/* Seller */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 mt-7">
              <p className="text-xs text-gray-400 font-semibold mb-3">
                LISTED BY
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                    {product.seller.charAt(0)}
                  </div>

                  <div>
                    <p className="font-semibold text-gray-900">
                      {product.seller}
                    </p>

                    <p className="text-xs text-gray-400">
                      StudyCycle student
                    </p>
                  </div>
                </div>

                <ShieldCheck className="text-green-500" size={22} />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mt-7">
              <Button
                className="flex-1"
                onClick={() => setCurrentPage("Cart")}
              >
                Add to Cart
              </Button>

              <button
                onClick={() => setCurrentPage("Messages")}
                className="flex items-center justify-center gap-2 border border-purple-600 text-purple-700 px-5 py-3 rounded-xl font-semibold hover:bg-purple-50 transition"
              >
                <MessageCircle size={18} />
                Contact Seller
              </button>

              <button
                className="border border-gray-200 p-3 rounded-xl text-gray-500 hover:text-red-500 hover:bg-white transition"
                aria-label="Add to favourites"
              >
                <Heart size={20} />
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-5 flex items-center gap-2">
              <BookOpen size={15} />
              Helping students save on educational resources.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
