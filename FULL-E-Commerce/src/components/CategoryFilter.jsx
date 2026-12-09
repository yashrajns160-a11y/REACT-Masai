import { Tag } from 'lucide-react';

const CategoryFilter = ({
  categories = [],
  selectedCategory = 'All',
  setSelectedCategory,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-8 pb-4 border-b border-gray-800">
      <div className="flex items-center gap-2 text-gray-400 mr-1">
        <Tag className="w-4 h-4 text-orange-400" />
        <span className="text-sm font-semibold uppercase tracking-wider">
          Categories:
        </span>
      </div>

      {categories.map((category) => {
        const isActive = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory?.(category)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition duration-200 cursor-pointer ${
              isActive
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;