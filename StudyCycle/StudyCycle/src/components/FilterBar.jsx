import { SlidersHorizontal } from "lucide-react";

function FilterBar({ filters, setFilters }) {
  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal size={18} className="text-purple-600" />
        <h3 className="font-semibold text-gray-800">
          Filters
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div>
          <label className="block text-sm text-gray-600 mb-2">
            Category
          </label>
          <select
            name="category"
            value={filters.category}
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-purple-500"
          >
            <option value="">All Categories</option>
            <option value="Textbooks">Textbooks</option>
            <option value="Stationery">Stationery</option>
            <option value="Electronics">Electronics</option>
            <option value="Study Notes">Study Notes</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-2">
            Condition
          </label>
          <select
            name="condition"
            value={filters.condition}
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-purple-500"
          >
            <option value="">Any Condition</option>
            <option value="New">New</option>
            <option value="Like New">Like New</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-2">
            Listing Type
          </label>
          <select
            name="type"
            value={filters.type}
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-purple-500"
          >
            <option value="">Buy or Rent</option>
            <option value="For Sale">For Sale</option>
            <option value="For Rent">For Rent</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-2">
            Maximum Price (R)
          </label>
          <input
            type="number"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={handleChange}
            placeholder="Any price"
            min="0"
            className="w-full p-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-purple-500"
          />
        </div>

      </div>
    </div>
  );
}

export default FilterBar;
