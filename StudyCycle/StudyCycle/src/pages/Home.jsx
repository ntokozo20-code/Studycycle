import { useState, useEffect } from "react";
import { ArrowRight, BookOpen, TrendingUp } from "lucide-react";

import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CatergoryCard";
import SearchBar from "../components/SearchBar";
import Button from "../components/Buttons";
import supabase from "../supabase";

function Home({
  setCurrentPage,
  onProductClick,
  favoriteIds,
  onToggleFavorite
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const categories = [
    { name: "Textbooks" },
    { name: "Stationery" },
    { name: "Electronics" },
    { name: "Study Notes" }
  ];

  // Fetch recently listed products from Supabase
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
        console.error("Home listings error:", error.message);
        setErrorMessage("Could not load marketplace listings.");
        setLoading(false);
        return;
      }

      // Convert database listings into ProductCard format
      const formattedProducts = (data || []).map((listing) => ({
        id: listing.id,
        name: listing.title,
        price: Number(listing.price),
        type: listing.listing_type === "sale" ? "For Sale" : "For Rent",
        rental_period: listing.rental_period,
        category: listing.category,
        condition: listing.condition,
        description: listing.description,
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

  // Search products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate category counts from real listings
  const categoriesWithCounts = categories.map((category) => ({
    ...category,
    count: products.filter(
      (product) => product.category === category.name
    ).length
  }));

  // Show only the four newest matching products
  const recentProducts = filteredProducts.slice(0, 4);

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
          {categoriesWithCounts.map((category) => (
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

        {loading ? (
          <div className="bg-white rounded-2xl p-10 text-center">
            <p className="text-gray-500">
              Loading recently listed resources...
            </p>
          </div>

        ) : errorMessage ? (
          <div className="bg-white rounded-2xl p-10 text-center">
            <p className="text-red-500">{errorMessage}</p>
          </div>

        ) : recentProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recentProducts.map((product) => (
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

