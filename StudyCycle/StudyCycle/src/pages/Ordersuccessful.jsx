import {
  CheckCircle,
  Package,
  ShoppingBag,
  ArrowRight,
  CalendarDays,
  Wallet
} from "lucide-react";

import Button from "../components/Buttons";

function OrderSuccess({ setCurrentPage, order }) {
  const items = order?.items || [];

  // Support both cart items and saved database order items
  const isRental = (item) =>
    item.listing_type === "rent" || item.type === "For Rent";

  const hasRentals = items.some(isRental);
  const hasPurchases = items.some((item) => !isRental(item));

  const rentalDepositTotal = items.reduce((sum, item) => {
    if (isRental(item)) {
      return sum +
        Number(item.rental_deposit || 0) *
        Number(item.quantity || 1);
    }

    return sum;
  }, 0);

  const rentalPeriods = {
    day: "per day",
    week: "per week",
    month: "per month",
    semester: "per semester"
  };

  const deliveryMethod = order?.delivery_method || order?.deliveryMethod;
  const paymentMethod = order?.payment_method || order?.paymentMethod;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-xl">
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm">

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle size={45} className="text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Order Placed!
          </h1>

          <p className="mt-3 text-gray-500">
            Thank you for shopping with StudyCycle.
            Your order has been successfully submitted.
          </p>

          <div className="mt-8 rounded-2xl bg-purple-50 p-5 text-left">

            <div className="mb-4 flex items-center gap-3">
              <Package className="text-purple-700" size={22} />

              <div>
                <p className="font-semibold text-gray-900">
                  Order Confirmation
                </p>

                <p className="break-all text-sm text-gray-500">
                  {order?.id
                    ? `Order #${order.id}`
                    : "Your order has been received"}
                </p>
              </div>
            </div>

            <div className="flex justify-between border-t border-purple-100 pt-4">
              <span className="text-gray-600">Order Status</span>
              <span className="font-semibold text-yellow-600">
                Pending
              </span>
            </div>

            <div className="mt-3 flex justify-between">
              <span className="text-gray-600">Payment Status</span>
              <span className="font-semibold text-gray-800">
                Awaiting Payment
              </span>
            </div>

            <div className="mt-3 flex justify-between gap-3">
              <span className="text-gray-600">Delivery Method</span>
              <span className="text-right font-semibold text-gray-800">
                {deliveryMethod === "paxi"
                  ? "PAXI Delivery"
                  : "Campus Collection"}
              </span>
            </div>

            {paymentMethod && (
              <div className="mt-3 flex justify-between gap-3">
                <span className="text-gray-600">Payment Method</span>
                <span className="text-right font-semibold text-gray-800">
                  {paymentMethod === "eft"
                    ? "EFT / Bank Transfer"
                    : "Pay on Collection"}
                </span>
              </div>
            )}

            {(hasRentals || hasPurchases) && (
              <div className="mt-5 border-t border-purple-100 pt-4">
                <p className="mb-3 font-semibold text-gray-900">
                  Order Items
                </p>

                {hasPurchases && (
                  <p className="mb-2 text-sm text-gray-700">
                    <ShoppingBag
                      size={15}
                      className="mr-2 inline text-purple-600"
                    />
                    Includes purchased items
                  </p>
                )}

                {hasRentals && (
                  <div className="space-y-3">
                    <p className="text-sm text-gray-700">
                      <CalendarDays
                        size={15}
                        className="mr-2 inline text-purple-600"
                      />
                      Includes rental items
                    </p>

                    {items.filter(isRental).map((item, index) => (
                      <div
                        key={item.id || item.listing_id || index}
                        className="rounded-xl bg-white p-3"
                      >
                        <p className="text-sm font-medium text-gray-900">
                          {item.product_name || item.name || item.title}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {rentalPeriods[item.rental_period] ||
                            "Rental period to be arranged"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Rental price: R
                          {Number(item.unit_price ?? item.price ?? 0).toFixed(2)}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Quantity: {item.quantity || 1}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Refundable deposit per item: R
                          {Number(item.rental_deposit || 0).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {order?.total !== undefined && (
              <div className="mt-5 flex justify-between border-t border-purple-100 pt-4">
                <span className="font-semibold text-gray-900">
                  Order Total
                </span>

                <span className="font-bold text-purple-700">
                  R{Number(order.total).toFixed(2)}
                </span>
              </div>
            )}

            {hasRentals && rentalDepositTotal > 0 && (
              <div className="mt-3 flex justify-between gap-3">
                <span className="flex items-center gap-1 text-gray-600">
                  <Wallet size={15} />
                  Total Refundable Deposits
                </span>

                <span className="font-semibold text-gray-800">
                  R{rentalDepositTotal.toFixed(2)}
                </span>
              </div>
            )}

          </div>

          {hasRentals && (
            <div className="mt-5 rounded-xl border border-purple-100 bg-white p-4 text-left">
              <p className="text-sm font-semibold text-purple-800">
                Remember your rental arrangements
              </p>

              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                Contact the seller to agree on collection,
                rental dates, return arrangements and refundable
                deposit payment.
              </p>
            </div>
          )}

          <div className="mt-8 space-y-3">
            <Button
              className="w-full"
              onClick={() => setCurrentPage("Browse")}
            >
              <span className="flex items-center justify-center gap-2">
                <ShoppingBag size={18} />
                Continue Shopping
                <ArrowRight size={18} />
              </span>
            </Button>

            <button
              onClick={() => setCurrentPage("Home")}
              className="w-full rounded-xl border border-gray-200 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Back to Home
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;


