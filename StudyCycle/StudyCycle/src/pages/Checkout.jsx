import { useState } from "react";
import {
  ShoppingBag,
  MapPin,
  Truck,
  CreditCard,
  ArrowLeft,
  CalendarDays,
  Wallet
} from "lucide-react";

import Button from "../components/Buttons";
import supabase from "../supabase";

function Checkout({
  setCurrentPage,
  cartItems,
  setCartItems,
  setCurrentOrder
}) {
  const [deliveryMethod, setDeliveryMethod] = useState("collection");
  const [paymentMethod, setPaymentMethod] = useState("eft");

  const [buyerDetails, setBuyerDetails] = useState({
    fullName: "",
    email: "",
    phone: ""
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const isRental = (item) =>
    item.type === "For Rent" || item.listing_type === "rent";

  const hasRentals = cartItems.some(isRental);

  const rentalDepositTotal = cartItems.reduce(
    (sum, item) => {
      if (isRental(item)) {
        return sum + Number(item.rental_deposit || 0) * item.quantity;
      }

      return sum;
    },
    0
  );

  const rentalPeriods = {
    day: "per day",
    week: "per week",
    month: "per month",
    semester: "per semester"
  };

  const handleDetailsChange = (e) => {
    setBuyerDetails({
      ...buyerDetails,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = async () => {
    setErrorMessage("");

    if (
      !buyerDetails.fullName.trim() ||
      !buyerDetails.email.trim() ||
      !buyerDetails.phone.trim()
    ) {
      setErrorMessage("Please complete all your contact details.");
      return;
    }

    if (cartItems.length === 0) {
      setErrorMessage("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error("Please log in before placing an order.");
      }

      const orderItems = cartItems.map((item) => ({
        id: item.id,
        quantity: item.quantity
      }));

      // Create the order in Supabase
      const { data: orderId, error: orderError } =
        await supabase.rpc("create_studycycle_order", {
          p_buyer_name: buyerDetails.fullName.trim(),
          p_buyer_email: buyerDetails.email.trim(),
          p_buyer_phone: buyerDetails.phone.trim(),
          p_delivery_method: deliveryMethod,
          p_payment_method: paymentMethod,
          p_items: orderItems
        });

      if (orderError) {
        throw orderError;
      }

      // Fetch the saved order
      const { data: savedOrder, error: fetchError } =
        await supabase
          .from("orders")
          .select("*")
          .eq("id", orderId)
          .single();

      if (fetchError) {
        throw fetchError;
      }

      // Fetch the actual saved order items
      const { data: savedItems, error: itemsError } =
        await supabase
          .from("order_items")
          .select("*")
          .eq("order_id", orderId);

      if (itemsError) {
        console.error("Could not fetch saved order items:", itemsError);
      }

      // Use saved database items for the confirmation page
      setCurrentOrder({
        ...savedOrder,
        items: savedItems?.length ? savedItems : cartItems
      });

      setCartItems([]);
      setCurrentPage("OrderSuccess");

    } catch (error) {
      console.error("Checkout error:", error);

      setErrorMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <button
          onClick={() => setCurrentPage("Cart")}
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-purple-700"
        >
          <ArrowLeft size={18} />
          Back to Cart
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Checkout
          </h1>

          <p className="mt-2 text-gray-500">
            Almost there! Complete your order details.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          <div className="space-y-6 lg:col-span-2">

            {/* Contact Details */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-xl font-semibold text-gray-900">
                Contact Details
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={buyerDetails.fullName}
                  onChange={handleDetailsChange}
                  className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-500"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={buyerDetails.email}
                  onChange={handleDetailsChange}
                  className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-500"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={buyerDetails.phone}
                  onChange={handleDetailsChange}
                  className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-500 sm:col-span-2"
                />
              </div>
            </div>

            {/* Delivery Method */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-xl font-semibold text-gray-900">
                Collection or Delivery
              </h2>

              <div className="space-y-3">

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4">
                  <input
                    type="radio"
                    name="delivery"
                    value="collection"
                    checked={deliveryMethod === "collection"}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                  />

                  <MapPin className="text-purple-700" />

                  <div>
                    <p className="font-medium text-gray-900">
                      Campus Collection
                    </p>

                    <p className="text-sm text-gray-500">
                      Arrange collection directly with the seller.
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4">
                  <input
                    type="radio"
                    name="delivery"
                    value="paxi"
                    checked={deliveryMethod === "paxi"}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                  />

                  <Truck className="text-purple-700" />

                  <div>
                    <p className="font-medium text-gray-900">
                      PAXI Delivery
                    </p>

                    <p className="text-sm text-gray-500">
                      Have your order delivered through PAXI.
                    </p>
                  </div>
                </label>

              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-xl font-semibold text-gray-900">
                Payment Method
              </h2>

              <div className="space-y-3">

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4">
                  <input
                    type="radio"
                    name="payment"
                    value="eft"
                    checked={paymentMethod === "eft"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />

                  <CreditCard className="text-purple-700" />

                  <div>
                    <p className="font-medium text-gray-900">
                      EFT / Bank Transfer
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay through your banking app.
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4">
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === "cash"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />

                  <ShoppingBag className="text-purple-700" />

                  <div>
                    <p className="font-medium text-gray-900">
                      Pay on Collection
                    </p>

                    <p className="text-sm text-gray-500">
                      Arrange payment directly with the seller.
                    </p>
                  </div>
                </label>

              </div>
            </div>

          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-semibold text-gray-900">
              Order Summary
            </h2>

            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="border-b border-gray-100 pb-4">

                  <div className="flex justify-between gap-3">
                    <div>
                      <p className="font-medium text-gray-800">
                        {item.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      {isRental(item) && (
                        <div className="mt-2 space-y-1">
                          <p className="flex items-center gap-1 text-xs text-purple-700">
                            <CalendarDays size={13} />
                            {rentalPeriods[item.rental_period] || "Rental"}
                          </p>

                          <p className="flex items-center gap-1 text-xs text-gray-500">
                            <Wallet size={13} />
                            Deposit: R
                            {Number(item.rental_deposit || 0).toFixed(2)}
                          </p>
                        </div>
                      )}
                    </div>

                    <p className="font-medium text-gray-900">
                      R{(Number(item.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>

                </div>
              ))}
            </div>

            <div className="my-5 border-t border-gray-100" />

            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>

              <span className="text-purple-700">
                R{total.toFixed(2)}
              </span>
            </div>

            {hasRentals && (
              <div className="mt-5 rounded-xl bg-purple-50 p-4">
                <p className="text-sm font-semibold text-purple-800">
                  Rental arrangements
                </p>

                <p className="mt-2 text-xs leading-relaxed text-purple-700">
                  Rental deposits are refundable and are not included
                  in the order total.
                </p>

                <p className="mt-2 text-xs leading-relaxed text-purple-700">
                  Agree on rental dates, return arrangements and
                  deposit payment directly with the seller.
                </p>

                {rentalDepositTotal > 0 && (
                  <p className="mt-3 text-sm font-semibold text-purple-800">
                    Total refundable deposits: R
                    {rentalDepositTotal.toFixed(2)}
                  </p>
                )}
              </div>
            )}

            {errorMessage && (
              <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                {errorMessage}
              </p>
            )}

            <Button
              className="mt-6 w-full"
              disabled={cartItems.length === 0 || loading}
              onClick={handlePlaceOrder}
            >
              {loading ? "Placing Order..." : "Place Order"}
            </Button>

            <p className="mt-3 text-center text-xs text-gray-400">
              Payment will be arranged according to your selected method.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;

