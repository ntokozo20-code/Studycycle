import {
  BookOpen,
  Pencil,
  Laptop,
  FileText
} from "lucide-react";

function CategoryCard({ category, onClick }) {
  const icons = {
    Textbooks: BookOpen,
    Stationery: Pencil,
    Electronics: Laptop,
    "Study Notes": FileText
  };

  const Icon = icons[category.name] || BookOpen;

  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-3 bg-white border border-gray-100 rounded-2xl p-5 hover:border-purple-300 hover:bg-purple-50 transition duration-200"
    >
      <div className="w-14 h-14 flex items-center justify-center bg-purple-100 text-purple-700 rounded-2xl">
        <Icon size={26} />
      </div>

      <span className="text-sm font-semibold text-gray-800">
        {category.name}
      </span>

      <span className="text-xs text-gray-400">
        {category.count} items
      </span>
    </button>
  );
}

export default CategoryCard;
