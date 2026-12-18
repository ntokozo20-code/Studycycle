import { useState } from "react";
import { Plus, Pencil, Trash2, Package } from "lucide-react";

import Button from "../components/Buttons";

function MyListings({ setCurrentPage }) {
  const [listings, setListings] = useState([
    {
      id: 1,
      name: "Introduction to Programming",
      price: 180,
      type: "For Sale",
      condition: "Like New",
      status: "Available",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600"
    },
    {
      id: 2,
      name: "Scientific Calculator",
      price: 120,
      type: "For Sale",
      condition: "Good",
      status: "Available",
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=600"
    },
    {
      id: 3,
      name: "Academic Writing Guide",
      price: 80,
      type: "For Rent",
      condition: "Good",
      status: "Rented",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600"
    }
  ]);

  const deleteListing = (id) => {
    setListings(listings.filter((listing) => listing.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-10 py-8">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
          <div>
            <p className="text-purple-600 text-sm font-semibold">
              YOUR SELLER SPACE
            </p>

            <h1 className="text-3xl font-bold text-gray-900 mt-2">
              My Listings
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Keep track of the resources you've shared.
            </p>
          </div>

          <Button onClick={() => setCurrentPage("CreateListing")}>
            <Plus size={18} className="inline mr-2" />
            Create Listing
          </Button>
        </div>

        {/* Listing Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500">Total Listings</p>
            <h2 className="text-2xl font-bold text-gray-900 mt-2">
              {listings.length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500">Available</p>
            <h2 className="text-2xl font-bold text-green-600 mt-2">
              {listings.filter((item) => item.status === "Available").length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500">Rented / Sold</p>
            <h2 className="text-2xl font-bold text-purple-600 mt-2">
              {listings.filter((item) => item.status !== "Available").length}
            </h2>
          </div>

        </div>

        {/* Listings */}
        {listings.length > 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

            <div className="p-5 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">
                Your Resources
              </h2>
            </div>

            <div className="divide-y divide-gray-100">
              {listings.map((listing) => (
                <div
                  key={listing.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center gap-5"
                >
                  <img
                    src={listing.image}
                    alt={listing.name}
                    className="w-full sm:w-24 h-24 object-cover rounded-xl"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {listing.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {listing.condition} · {listing.type}
                    </p>

                    <p className="text-purple-700 font-bold mt-2">
                      R{listing.price}
                    </p>
                  </div>

                  <div>
                    <span
                      className={`text-xs font-semibold px-3 py-2 rounded-full ${
                        listing.status === "Available"
                          ? "bg-green-100 text-green-700"
                          : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {listing.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => alert("Editing will be added later.")}
                      className="p-2 rounded-lg text-gray-500 hover:bg-purple-50 hover:text-purple-600"
                      aria-label="Edit listing"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => deleteListing(listing.id)}
                      className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-500"
                      aria-label="Delete listing"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <Package size={40} className="text-purple-400 mx-auto mb-4" />

            <h2 className="font-bold text-gray-900 text-lg">
              No listings yet
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Start sharing your unused study resources with other students.
            </p>

            <Button
              className="mt-6"
              onClick={() => setCurrentPage("CreateListing")}
            >
              Create Your First Listing
            </Button>
          </div>
        )}

      </div>
    </div>
  );
}

export default MyListings;
