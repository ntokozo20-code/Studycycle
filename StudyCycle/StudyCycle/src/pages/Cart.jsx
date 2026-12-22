import {
  ShoppingBag,
  ArrowLeft,
  ShoppingCart,
  CalendarDays
} from "lucide-react";

import CartItem from "../components/CartItem";
import Button from "../components/Buttons";

function Cart({ setCurrentPage, cartItems, setCartItems }) {

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const hasRentals = cartItems.some(
    (item) => item.type === "For Rent"
  );

  const rentalPeriods = {
    day: "per day",
    week: "per week",
    month: "per month",
    semester: "per semester"
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-10 py-8">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <p className="text-purple-600 text-sm font-semibold">
            YOUR SHOPPING BAG
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            My Cart
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Review your selected study resources.
          </p>
        </div>

        {cartItems.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingBag size={20} className="text-purple-600" />

                <h2 className="font-bold text-gray-900">
                  Cart Items ({cartItems.length})
                </h2>
              </div>

              {cartItems.map((item) => (
                <div key={item.id}>
                  <CartItem
                    item={item}
                    onRemove={removeItem}
                    onQuantityChange={updateQuantity}
                  />

                  {item.type === "For Rent" && (
                    <div className="bg-purple-50 border border-purple-100 rounded-xl px-4 py-3 mt-2 flex items-center gap-2">
                      <CalendarDays
                        size={17}
                        className="text-purple-600"
                      />

                      <p className="text-xs text-purple-700">
                        Rental price: {rentalPeriods[item.rental_period] || "Rental period to be arranged"}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              <button
                onClick={() => setCurrentPage("Browse")}
                className="flex items-center gap-2 text-purple-600 font-semibold text-sm hover:text-purple-800 pt-4"
              >
                <ArrowLeft size={17} />
                Continue shopping
              </button>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white border border-gray-100 rounded-2xl p-6 sticky top-6">
                <h2 className="text-lg font-bold text-gray-900 mb-6">
                  Order Summary
                </h2>

                <div className="flex justify-between text-sm text-gray-500 mb-4">
                  <span>Subtotal</span>
                  <span>R{total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm text-gray-500 mb-5">
                  <span>Delivery</span>
                  <span className="text-green-600">Calculated later</span>
                </div>

                <div className="border-t border-gray-100 pt-5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900">
                      Total
                    </span>

                    <span className="text-xl font-bold text-purple-700">
                      R{total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {hasRentals && (
                  <p className="text-xs text-gray-500 mt-4 leading-relaxed">
                    Rental deposits are not included in this total.
                    Arrange refundable deposits and return details
                    directly with the seller.
                  </p>
                )}

                <Button
                  block
                  className="w-full mt-7"
                  onClick={() => setCurrentPage("Checkout")}
                >
                  Proceed to Checkout
                </Button>

                <p className="text-xs text-gray-400 text-center mt-4">
                  Secure student-to-student marketplace.
                </p>
              </div>
            </div>

          </div>
        ) : (

          /* Empty Cart */
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center">
            <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-5">
              <ShoppingCart size={35} />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Your cart is empty
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Looks like you haven't added any study resources yet.
            </p>

            <Button
              className="mt-6"
              onClick={() => setCurrentPage("Browse")}
            >
              Explore Marketplace
            </Button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Cart;
