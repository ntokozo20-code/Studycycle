import { useState, useEffect } from "react";
import { Search } from "lucide-react";

import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import supabase from "../supabase";

function Browse({
  setCurrentPage,
  onProductClick,
  favoriteIds,
  onToggleFavorite
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [filters, setFilters] = useState({
    category: "",
    condition: "",
    type: "",
    maxPrice: ""
  });

  // Fetch active listings from Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setErrorMessage("");

      const { data, error } = await supabase
        .from("listings")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Browse listings error:", error.message);
        setErrorMessage("Could not load marketplace listings. Please try again.");
        setLoading(false);
        return;
      }

      // Convert database fields into the format ProductCard uses
      const formattedProducts = (data || []).map((listing) => ({
        id: listing.id,
        name: listing.title,
        price: Number(listing.price),
        type: listing.listing_type === "sale" ? "For Sale" : "For Rent",
        rental_period: listing.rental_period,
        category: listing.category,
        condition: listing.condition,
        seller_id: listing.seller_id,
        seller: "Student",
        location: listing.location || "Location not specified",
        image: listing.image_url || ""
      }));

      setProducts(formattedProducts);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  // Search and filter listings
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      !filters.category || product.category === filters.category;

    const matchesCondition =
      !filters.condition || product.condition === filters.condition;

    const matchesType =
      !filters.type || product.type === filters.type;

    const matchesPrice =
      !filters.maxPrice || product.price <= Number(filters.maxPrice);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesCondition &&
      matchesType &&
      matchesPrice
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-10 py-8">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <p className="text-purple-600 text-sm font-semibold">
            EXPLORE STUDYCYCLE
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Browse Marketplace
          </h1>

          <p className="text-gray-500 mt-2">
            Discover affordable resources shared by fellow students.
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            placeholder="Search for textbooks, calculators, notes..."
          />
        </div>

        {/* Filters */}
        <div className="mb-8">
          <FilterBar
            filters={filters}
            setFilters={setFilters}
          />
        </div>

        {/* Results Heading */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Available Resources
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {filteredProducts.length} items found
            </p>
          </div>

          <button
            onClick={() => {
              setSearchTerm("");
              setFilters({
                category: "",
                condition: "",
                type: "",
                maxPrice: ""
              });
            }}
            className="text-sm text-purple-600 font-semibold hover:text-purple-800"
          >
            Clear filters
          </button>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <p className="text-gray-500">
              Loading marketplace listings...
            </p>
          </div>

        ) : errorMessage ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <p className="text-red-500">{errorMessage}</p>
          </div>

        ) : filteredProducts.length > 0 ? (
          /* Products */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => onProductClick(product)}
                isFavorite={favoriteIds.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>

        ) : (
          /* Empty State */
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <div className="bg-purple-100 text-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={28} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              No resources found
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Try changing your search or filters.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Browse;

