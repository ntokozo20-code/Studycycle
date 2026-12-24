
import {
  Users,
  BookOpen,
  ShoppingBag,
  TrendingUp,
  MoreHorizontal,
  ShieldCheck
} from "lucide-react";

import Button from "../components/buttons";

function AdminDashboard({ setCurrentPage }) {
  const stats = [
    {
      title: "Total Users",
      value: "248",
      change: "+12 this month",
      icon: Users
    },
    {
      title: "Total Listings",
      value: "156",
      change: "+8 this month",
      icon: BookOpen
    },
    {
      title: "Completed Orders",
      value: "89",
      change: "+15 this month",
      icon: ShoppingBag
    },
    {
      title: "Marketplace Growth",
      value: "18%",
      change: "This month",
      icon: TrendingUp
    }
  ];

  const recentListings = [
    {
      id: 1,
      name: "Introduction to Economics",
      seller: "Thabo Mokoena",
      price: 180,
      status: "Available"
    },
    {
      id: 2,
      name: "Scientific Calculator",
      seller: "Lerato Nkosi",
      price: 250,
      status: "Available"
    },
    {
      id: 3,
      name: "Business Management Notes",
      seller: "Sarah Dlamini",
      price: 80,
      status: "Sold"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-5 md:p-10">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-purple-700 mb-2">
              <ShieldCheck size={20} />
              <span className="text-sm font-semibold">Admin Panel</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Dashboard Overview
            </h1>

            <p className="text-gray-500 mt-2">
              Keep track of what's happening on StudyCycle.
            </p>
          </div>

          <Button onClick={() => setCurrentPage("Home")} variant="outline">
            Back to Marketplace
          </Button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-white rounded-2xl border border-gray-100 p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                    <Icon size={22} />
                  </div>

                  <MoreHorizontal size={20} className="text-gray-400" />
                </div>

                <p className="text-sm text-gray-500 mt-5">{stat.title}</p>

                <h2 className="text-2xl font-bold text-gray-900 mt-1">
                  {stat.value}
                </h2>

                <p className="text-xs text-green-600 mt-2">
                  {stat.change}
                </p>
              </div>
            );
          })}
        </div>

        {/* Recent Listings */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <div>
              <h2 className="font-bold text-gray-900">Recent Listings</h2>
              <p className="text-sm text-gray-500 mt-1">
                Latest items added to the marketplace.
              </p>
            </div>

            <span className="text-sm text-purple-700 font-semibold">
              {recentListings.length} listings
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Seller</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentListings.map((listing) => (
                  <tr key={listing.id} className="border-t border-gray-100">
                    <td className="p-4 text-sm font-medium text-gray-800">
                      {listing.name}
                    </td>

                    <td className="p-4 text-sm text-gray-500">
                      {listing.seller}
                    </td>

                    <td className="p-4 text-sm font-semibold text-gray-800">
                      R{listing.price}
                    </td>

                    <td className="p-4">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          listing.status === "Available"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {listing.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
