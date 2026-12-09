import { useMemo, useState } from 'react';
import SearchFilter from '../components/SearchFilter';
import CategoryFilter from '../components/CategoryFilter';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { categories } from '../data/product';

const ProductList = () => {
  const { products } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [products, searchTerm, selectedCategory]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

  return (
    <div className="container mx-auto px-4 md:px-8 pt-8 pb-12">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Featured <span className="text-orange-400">Tech Gear</span>
          </h2>
          <p className="text-gray-400 mt-1 text-sm sm:text-base">
            High-performance hardware curated for creators, gamers, and pros.
          </p>
        </div>
        <p className="text-sm text-gray-400 font-medium">
          Showing{' '}
          <span className="text-white font-bold">{filteredProducts.length}</span>{' '}
          of <span className="text-white font-bold">{products.length}</span>{' '}
          products
        </p>
      </div>

      <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 bg-gray-900 rounded-2xl border border-gray-800">
          <p className="text-xl font-bold text-white mb-2">
            No matching products found
          </p>
          <p className="text-gray-400 mb-6">
            Try adjusting your search term or selecting a different category.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition duration-200 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;