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

  const hasRentals = items.some(
    (item) => item.type === "For Rent"
  );

  const hasPurchases = items.some(
    (item) => item.type !== "For Rent"
  );

  const rentalDepositTotal = items.reduce(
    (sum, item) => {
      if (item.type === "For Rent") {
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

  const deliveryMethod = order?.delivery_method || order?.deliveryMethod;
  const paymentMethod = order?.payment_method || order?.paymentMethod;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-xl">

        <div className="rounded-3xl bg-white p-8 text-center shadow-sm">

          {/* Success Icon */}
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle size={45} className="text-green-600" />
          </div>

          {/* Success Message */}
          <h1 className="text-3xl font-bold text-gray-900">
            Order Placed!
          </h1>

          <p className="mt-3 text-gray-500">
            Thank you for shopping with StudyCycle.
            Your order has been successfully submitted.
          </p>

          {/* Order Information */}
          <div className="mt-8 rounded-2xl bg-purple-50 p-5 text-left">

            <div className="mb-4 flex items-center gap-3">
              <Package className="text-purple-700" size={22} />

              <div>
                <p className="font-semibold text-gray-900">
                  Order Confirmation
                </p>

                <p className="text-sm text-gray-500 break-all">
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

              <span className="font-semibold text-gray-800 text-right">
                {deliveryMethod === "paxi"
                  ? "PAXI Delivery"
                  : "Campus Collection"}
              </span>
            </div>

            {paymentMethod && (
              <div className="mt-3 flex justify-between gap-3">
                <span className="text-gray-600">Payment Method</span>

                <span className="font-semibold text-gray-800 text-right">
                  {paymentMethod === "eft"
                    ? "EFT / Bank Transfer"
                    : "Pay on Collection"}
                </span>
              </div>
            )}

            {/* Listing Types */}
            {(hasRentals || hasPurchases) && (
              <div className="mt-5 border-t border-purple-100 pt-4">
                <p className="font-semibold text-gray-900 mb-3">
                  Order Items
                </p>

                {hasPurchases && (
                  <p className="text-sm text-gray-700 mb-2">
                    <ShoppingBag
                      size={15}
                      className="inline mr-2 text-purple-600"
                    />
                    Includes purchased items
                  </p>
                )}

                {hasRentals && (
                  <div className="space-y-3">
                    <p className="text-sm text-gray-700">
                      <CalendarDays
                        size={15}
                        className="inline mr-2 text-purple-600"
                      />
                      Includes rental items
                    </p>

                    {items
                      .filter((item) => item.type === "For Rent")
                      .map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl bg-white p-3"
                        >
                          <p className="font-medium text-gray-900 text-sm">
                            {item.name}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            {rentalPeriods[item.rental_period] || "Rental period to be arranged"}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            Refundable deposit: R
                            {Number(item.rental_deposit || 0).toFixed(2)}
                          </p>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}

            {/* Total */}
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
                <span className="text-gray-600 flex items-center gap-1">
                  <Wallet size={15} />
                  Refundable Deposits
                </span>

                <span className="font-semibold text-gray-800">
                  R{rentalDepositTotal.toFixed(2)}
                </span>
              </div>
            )}

          </div>

          {/* Rental Reminder */}
          {hasRentals && (
            <div className="mt-5 rounded-xl border border-purple-100 bg-white p-4 text-left">
              <p className="font-semibold text-purple-800 text-sm">
                Remember your rental arrangements
              </p>

              <p className="mt-2 text-xs text-gray-500 leading-relaxed">
                Contact the seller to agree on collection,
                rental dates, return arrangements and refundable
                deposit payment.
              </p>
            </div>
          )}

          {/* Buttons */}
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

