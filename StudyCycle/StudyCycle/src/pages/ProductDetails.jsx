import { useState } from "react";
import {
  ArrowLeft,
  Heart,
  MapPin,
  MessageCircle,
  ShieldCheck,
  BookOpen,
  CalendarDays,
  Wallet
} from "lucide-react";

import Button from "../components/Buttons";
import supabase from "../supabase";

function ProductDetails({
  setCurrentPage,
  product,
  previousPage,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
  onOpenConversation
}) {
  const [contactingSeller, setContactingSeller] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-5">
        <div className="bg-white rounded-2xl p-10 text-center max-w-md">
          <BookOpen size={40} className="text-purple-600 mx-auto mb-4" />

          <h2 className="text-xl font-bold text-gray-900">
            No product selected
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Please browse the marketplace and select a product to view its details.
          </p>

          <Button
            className="mt-6"
            onClick={() => setCurrentPage("Browse")}
          >
            Browse Marketplace
          </Button>
        </div>
      </div>
    );
  }

  const isRental = product.type === "For Rent";

  const rentalPeriods = {
    day: "per day",
    week: "per week",
    month: "per month",
    semester: "per semester"
  };

  // Find or create a conversation with the seller
  const handleContactSeller = async () => {
    if (contactingSeller) return;

    setContactingSeller(true);

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        alert("Please log in before contacting a seller.");
        setContactingSeller(false);
        return;
      }

      const currentUser = userData.user;
      const sellerId = product.seller_id || product.sellerId;

      if (!sellerId) {
        alert("Seller information could not be found. Please try again.");
        setContactingSeller(false);
        return;
      }

      if (sellerId === currentUser.id) {
        alert("This is your own listing.");
        setContactingSeller(false);
        return;
      }

      // Check whether a conversation already exists
      const { data: existingConversation, error: searchError } =
        await supabase
          .from("conversations")
          .select("id")
          .eq("listing_id", product.id)
          .or(
            `and(participant_one.eq.${currentUser.id},participant_two.eq.${sellerId}),and(participant_one.eq.${sellerId},participant_two.eq.${currentUser.id})`
          )
          .limit(1)
          .maybeSingle();

      if (searchError) {
        throw searchError;
      }

      let conversationId = existingConversation?.id;

      // Create a conversation if one does not exist
      if (!conversationId) {
        const { data: newConversation, error: createError } =
          await supabase
            .from("conversations")
            .insert({
              participant_one: currentUser.id,
              participant_two: sellerId,
              listing_id: product.id
            })
            .select()
            .single();

        if (createError) {
          throw createError;
        }

        conversationId = newConversation.id;
      }

      onOpenConversation(conversationId);

    } catch (error) {
      console.error("Contact seller error:", error.message);
      alert("Could not open the conversation: " + error.message);
    }

    setContactingSeller(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-10 py-8">
      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => setCurrentPage(previousPage || "Browse")}
          className="flex items-center gap-2 text-gray-500 hover:text-purple-600 mb-8 text-sm font-medium"
        >
          <ArrowLeft size={18} />
          Back to marketplace
        </button>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Product Image */}
          <div className="relative h-80 md:h-[500px] bg-purple-50 rounded-3xl overflow-hidden border border-gray-100 flex items-center justify-center">
            <BookOpen size={90} className="absolute text-purple-300" />
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
                className="w-full h-80 md:h-[500px] object-cover"
              />
            )}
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

            {/* Price */}
            <p className="text-3xl font-bold text-purple-700 mt-5">
              R{Number(product.price).toFixed(2)}
            </p>

            {isRental && (
              <p className="text-sm text-gray-500 mt-1">
                {rentalPeriods[product.rental_period] || "Rental price"}
              </p>
            )}

            {/* Rental Details */}
            {isRental && (
              <div className="bg-purple-50 border border-purple-100 rounded-2xl p-5 mt-6 space-y-4">

                <h2 className="font-bold text-gray-900">
                  Rental Information
                </h2>

                <div className="flex items-center gap-3">
                  <CalendarDays className="text-purple-600" size={21} />

                  <div>
                    <p className="text-xs text-gray-500">
                      Rental Period
                    </p>

                    <p className="font-semibold text-gray-900 capitalize">
                      {product.rental_period || "To be arranged"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Wallet className="text-purple-600" size={21} />

                  <div>
                    <p className="text-xs text-gray-500">
                      Refundable Deposit
                    </p>

                    <p className="font-semibold text-gray-900">
                      R{Number(product.rental_deposit || 0).toFixed(2)}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-purple-700">
                  Discuss the rental duration, return date and deposit
                  arrangements with the seller before confirming.
                </p>

              </div>
            )}

            {/* General Details */}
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
              {product.description || "No description provided."}
            </p>

            {/* Seller */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 mt-7">
              <p className="text-xs text-gray-400 font-semibold mb-3">
                LISTED BY
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                    {product.seller?.charAt(0) || "S"}
                  </div>

                  <div>
                    <p className="font-semibold text-gray-900">
                      {product.seller || "Student"}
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
                onClick={() => onAddToCart(product)}
              >
                {isRental ? "Request to Rent" : "Add to Cart"}
              </Button>

              <Button
                className="flex-1"
                onClick={handleContactSeller}
                disabled={contactingSeller}
              >
                <span className="flex items-center justify-center gap-2">
                  {contactingSeller ? "Opening..." : (
                    <>
                      <MessageCircle size={18} />
                      Contact Seller
                    </>
                  )}
                </span>
              </Button>

              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                className={`border border-gray-200 p-3 rounded-xl hover:bg-white transition ${
                  isFavorite
                    ? "text-purple-600"
                    : "text-gray-500 hover:text-red-500"
                }`}
                aria-label={
                  isFavorite ? "Remove from favourites" : "Add to favourites"
                }
                aria-pressed={isFavorite}
              >
                <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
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

