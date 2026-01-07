import { ChevronDown, Search, Loader, X } from "lucide-react";
import { useState, useEffect } from "react";
import productService from "../Services/productService";

export default function ShopBySidebar({ selectedTags, selectedBrands, onTagsChange, onBrandsChange }) {
  const [tags, setTags] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [tagsResponse, brandsResponse] = await Promise.all([
          productService.getAllTags(),
          productService.getAllBrands()
        ]);

        if (tagsResponse.success) {
          setTags(tagsResponse.data);
        }
        if (brandsResponse.success) {
          setBrands(brandsResponse.data);
        }
      } catch (err) {
        console.error('Error fetching sidebar data:', err);
        setError('Failed to load filters');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleTagChange = (tagName, checked) => {
    if (checked) {
      onTagsChange([...selectedTags, tagName]);
    } else {
      onTagsChange(selectedTags.filter(t => t !== tagName));
    }
  };

  const handleBrandChange = (brandName, checked) => {
    if (checked) {
      onBrandsChange([...selectedBrands, brandName]);
    } else {
      onBrandsChange(selectedBrands.filter(b => b !== brandName));
    }
  };

  const clearAllFilters = () => {
    onTagsChange([]);
    onBrandsChange([]);
  };

  const hasActiveFilters = selectedTags.length > 0 || selectedBrands.length > 0;

  if (loading) {
    return (
      <aside className="w-full lg:w-[280px] border border-gray-200 rounded-xl p-5 bg-white">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Shop By</h2>
        </div>
        <div className="flex items-center justify-center py-8">
          <Loader className="animate-spin" size={24} />
        </div>
      </aside>
    );
  }

  if (error) {
    return (
      <aside className="w-full lg:w-[280px] border border-gray-200 rounded-xl p-5 bg-white">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Shop By</h2>
        </div>
        <div className="text-red-500 text-sm">{error}</div>
      </aside>
    );
  }

  return (
    <aside className="w-full lg:w-[280px] border border-gray-200 rounded-xl p-5 bg-white">
      {/* TITLE */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">Shop By</h2>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-xs text-indigo-500 hover:text-indigo-700 flex items-center gap-1"
          >
            <X size={14} />
            Clear
          </button>
        )}
      </div>

      {/* SEARCH */}
      <div className="mb-6">
        <button className="flex w-full justify-between items-center font-medium mb-3">
          Search
          <ChevronDown size={18} />
        </button>
        <div className="relative">
          <input
            type="text"
            placeholder=""
            className="w-full border border-gray-200 rounded-lg py-2 pl-4 pr-10 focus:outline-none"
          />
          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>
      </div>

      {/* TAGS */}
      <div className="mb-6">
        <button className="flex w-full justify-between items-center font-medium mb-3">
          Tags
          <ChevronDown size={18} />
        </button>

        <div className="space-y-2 text-sm">
          {tags.length > 0 ? (
            tags.map(({ tag, count }) => (
              <label
                key={tag}
                className="flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    className="accent-indigo-500"
                    checked={selectedTags.includes(tag)}
                    onChange={(e) => handleTagChange(tag, e.target.checked)}
                  />
                  <span>{tag}</span>
                </div>
                <span className="text-gray-400">({count})</span>
              </label>
            ))
          ) : (
            <div className="text-gray-400 text-sm">No tags available</div>
          )}
        </div>
      </div>

      {/* BRANDS */}
      <div className="mb-6">
        <button className="flex w-full justify-between items-center font-medium mb-3">
          Brands
          <ChevronDown size={18} />
        </button>

        <div className="space-y-2 text-sm">
          {brands.length > 0 ? (
            brands.map(({ brand, count }) => (
              <label
                key={brand}
                className="flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    className="accent-indigo-500"
                    checked={selectedBrands.includes(brand)}
                    onChange={(e) => handleBrandChange(brand, e.target.checked)}
                  />
                  <span>{brand}</span>
                </div>
                <span className="text-gray-400">({count})</span>
              </label>
            ))
          ) : (
            <div className="text-gray-400 text-sm">No brands available</div>
          )}
        </div>
      </div>

      {/* COLOR */}
      <div>
        <button className="flex w-full justify-between items-center font-medium mb-3">
          Color
          <ChevronDown size={18} />
        </button>

        <div className="flex flex-wrap gap-3">
          {["#000", "#fff", "#e11d48", "#22c55e", "#3b82f6"].map((color) => (
            <button
              key={color}
              className="w-6 h-6 rounded-full border"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
