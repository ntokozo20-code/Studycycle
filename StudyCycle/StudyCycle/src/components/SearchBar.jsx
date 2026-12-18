import { Search, X } from "lucide-react";

function SearchBar({ searchTerm, setSearchTerm, placeholder = "Search for textbooks, stationery..." }) {
  return (
    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-4 py-3 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100 transition">
      
      <Search size={20} className="text-gray-400 shrink-0" />

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={placeholder}
        className="w-full outline-none text-sm text-gray-800 placeholder:text-gray-400 bg-transparent"
      />

      {searchTerm && (
        <button
          onClick={() => setSearchTerm("")}
          className="text-gray-400 hover:text-purple-600"
        >
          <X size={18} />
        </button>
      )}

    </div>
  );
}

export default SearchBar;
