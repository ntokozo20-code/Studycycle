
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

function Browse({ setCurrentPage }) {
  const [searchTerm, setSearchTerm] = useState("");

  const [filters, setFilters] = useState({
    category: "",
    condition: "",
    type: "",
    maxPrice: ""
  });

  const products = [
    {
      id: 1,
      name: "Introduction to Programming",
      price: 180,
      type: "For Sale",
      category: "Textbooks",
      condition: "Like New",
      seller: "Thabo M.",
      location: "Vanderbijlpark",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600"
    },
    {
      id: 2,
      name: "Scientific Calculator",
      price: 120,
      type: "For Sale",
      category: "Electronics",
      condition: "Good",
      seller: "Lerato K.",
      location: "Vanderbijlpark",
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=600"
    },
    {
      id: 3,
      name: "Academic Writing Guide",
      price: 80,
      type: "For Rent",
      category: "Textbooks",
      condition: "Good",
      seller: "Sipho N.",
      location: "Vanderbijlpark",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600"
    },
    {
      id: 4,
      name: "Student Stationery Set",
      price: 95,
      type: "For Sale",
      category: "Stationery",
      condition: "New",
      seller: "Amanda P.",
      location: "Vanderbijlpark",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600"
    },
    {
      id: 5,
      name: "Business Management Notes",
      price: 60,
      type: "For Sale",
      category: "Study Notes",
      condition: "Like New",
      seller: "Karabo S.",
      location: "Vanderbijlpark",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600"
    },
    {
      id: 6,
      name: "Laptop Stand",
      price: 150,
      type: "For Rent",
      category: "Electronics",
      condition: "Good",
      seller: "Neo M.",
      location: "Vanderbijlpark",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600"
    }
  ];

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

        {/* Products */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setCurrentPage("ProductDetails")}
              />
            ))}
          </div>
        ) : (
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
