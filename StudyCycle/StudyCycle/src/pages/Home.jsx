
import { useState } from "react";
import { ArrowRight, BookOpen, TrendingUp } from "lucide-react";

import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CatergoryCard";
import SearchBar from "../components/SearchBar";
import Button from "../components/Buttons";

function Home({ setCurrentPage }) {
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { name: "Textbooks", count: 120 },
    { name: "Stationery", count: 85 },
    { name: "Electronics", count: 34 },
    { name: "Study Notes", count: 67 }
  ];

  const products = [
    {
      id: 1,
      name: "Introduction to Programming",
      price: 180,
      type: "For Sale",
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
      condition: "New",
      seller: "Amanda P.",
      location: "Vanderbijlpark",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600"
    }
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-10 py-8">

      {/* Welcome Section */}
      <section className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-purple-600 font-semibold text-sm">
              YOUR STUDENT MARKETPLACE
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Welcome back!
            </h1>

            <p className="text-gray-500 mt-2">
              Find affordable study resources and make your next semester easier.
            </p>
          </div>

          <Button onClick={() => setCurrentPage("CreateListing")}>
            + Sell an Item
          </Button>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="max-w-7xl mx-auto mt-8">
        <div className="bg-gradient-to-r from-purple-700 to-violet-500 rounded-3xl p-7 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
              STUDY SMARTER
            </span>

            <h2 className="text-2xl md:text-3xl font-bold mt-4">
              Great resources. Better prices.
            </h2>

            <p className="text-purple-100 mt-2 max-w-lg">
              Discover second-hand textbooks and student essentials without
              breaking your budget.
            </p>

            <button
              onClick={() => setCurrentPage("Browse")}
              className="mt-6 bg-white text-purple-700 px-5 py-3 rounded-xl font-semibold text-sm hover:bg-purple-50 transition"
            >
              Explore Marketplace
              <ArrowRight size={16} className="inline ml-2" />
            </button>
          </div>

          <div className="hidden md:flex w-40 h-40 bg-white/15 rounded-full items-center justify-center">
            <BookOpen size={85} />
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="max-w-7xl mx-auto mt-10">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto mt-10">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Browse Categories
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Find exactly what you need.
            </p>
          </div>

          <button
            onClick={() => setCurrentPage("Browse")}
            className="text-purple-600 text-sm font-semibold hover:text-purple-800"
          >
            View all
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.name}
              category={category}
              onClick={() => setCurrentPage("Browse")}
            />
          ))}
        </div>
      </section>

      {/* Recently Listed */}
      <section className="max-w-7xl mx-auto mt-12 pb-10">
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp size={20} className="text-purple-600" />
              <h2 className="text-xl font-bold text-gray-900">
                Recently Listed
              </h2>
            </div>

            <p className="text-sm text-gray-500 mt-1">
              Check out resources shared by other students.
            </p>
          </div>

          <button
            onClick={() => setCurrentPage("Browse")}
            className="text-purple-600 text-sm font-semibold hover:text-purple-800"
          >
            See all
          </button>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setCurrentPage("ProductDetails")}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              No products found matching "{searchTerm}".
            </p>
          </div>
        )}
      </section>

    </div>
  );
}

export default Home;
