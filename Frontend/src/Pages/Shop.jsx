import React, { useState, useEffect } from "react";
import Navbaar2 from "../Components/Navbaar2";
import Footer from "../Components/Footer";
import ShopBySidebar from "../Components/ShopBySidebar";
import { useCart } from "../Context/CartContext";
import productService from "../Services/productService";
import {
  Grid2x2,
  LayoutGrid,
  List,
  Table,
  Heart,
  RefreshCcw,
  Search,
  ShoppingCart,
  Home,
  X,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Shop() {
  const [view, setView] = useState("grid-3"); // grid-2 | grid-3 | grid-4 | list
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]); // Store all products for filtering
  const [loading, setLoading] = useState(true);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const { addToCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  // Function to shuffle array using Fisher-Yates algorithm
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Extract search query and category from URL parameters
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchParam = urlParams.get('search');
    const categoryParam = urlParams.get('category');

    if (searchParam) {
      setSearchQuery(searchParam);
    } else {
      setSearchQuery("");
    }

    if (categoryParam) {
      setCategoryFilter(categoryParam);
      // Auto-select the tag based on category
      if (categoryParam === 'fashion') {
        setSelectedTags(['Fashion']);
      } else if (categoryParam === 'electronics') {
        setSelectedTags(['Electronics']);
      } else if (categoryParam === 'beauty') {
        setSelectedTags(['Beauty']);
      } else if (categoryParam === 'baby') {
        setSelectedTags(['Baby']);
      } else if (categoryParam === 'furniture') {
        setSelectedTags(['Furniture']);
      }
    } else {
      setCategoryFilter("");
      setSelectedTags([]);
    }
  }, [location.search]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAllProducts();
        const data = response.data; // Access the data array from the response
        console.log('Fetched products:', data); // Debug log
        const productsArray = Array.isArray(data) ? data : [];
        // Shuffle products for random display order
        const shuffledProducts = shuffleArray(productsArray);
        setAllProducts(shuffledProducts);
        setProducts(shuffledProducts);
      } catch (error) {
        console.error('Failed to fetch products:', error);
        setAllProducts([]);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter products based on selected tags, brands, and search query
  useEffect(() => {
    let filteredProducts = [...allProducts];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filteredProducts = filteredProducts.filter(product =>
        product.product_name?.toLowerCase().includes(query) ||
        product.brand?.toLowerCase().includes(query) ||
        product.tag?.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query)
      );
    }

    // Filter by selected tags
    if (selectedTags.length > 0) {
      filteredProducts = filteredProducts.filter(product =>
        selectedTags.includes(product.tag)
      );
    }

    // Filter by selected brands
    if (selectedBrands.length > 0) {
      filteredProducts = filteredProducts.filter(product =>
        selectedBrands.includes(product.brand)
      );
    }

    setProducts(filteredProducts);
  }, [selectedTags, selectedBrands, allProducts, searchQuery]);

  const handleAddToCart = (product) => {
    addToCart({
      id: product.id,
      title: product.product_name,
      price: product.price,
      image: product.image1, // Assuming image1 is the main image
      brand: product.brand || 'Default Brand',
      tag: product.tag || 'Special Offer'
    });
  };

  const gridClass =
    view === "grid-2"
      ? "grid-cols-1 sm:grid-cols-2"
      : view === "grid-4"
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : view === "list"
      ? "grid-cols-1"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <Navbaar2 />

      <div className="bg-white">
        <div className="mx-auto px-6 py-8">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Home size={16} />
            <span>/</span>
            <span className="text-gray-600">Shop</span>
            {categoryFilter && (
              <>
                <span>/</span>
                <span className="text-indigo-600 capitalize">{categoryFilter}</span>
              </>
            )}
          </div>

          {/* Category Title */}
          {categoryFilter && (
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 capitalize">
              {categoryFilter} Collection
            </h1>
          )}

          {/* Main Layout: Sidebar and Products */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Left Sidebar */}
            <div className="w-full lg:w-[300px] xl:w-[350px] flex-shrink-0 order-2 lg:order-1">
              <ShopBySidebar 
                selectedTags={selectedTags}
                selectedBrands={selectedBrands}
                onTagsChange={setSelectedTags}
                onBrandsChange={setSelectedBrands}
              />
            </div>

            {/* Right Side: Products */}
            <div className="flex-1 order-1 lg:order-2">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border border-gray-200 rounded-lg px-4 py-3 mb-8">
                <div className="flex gap-4">
                  <button onClick={() => setView("grid-2")}>
                    <Grid2x2 className={view === "grid-2" ? "text-indigo-500" : "text-gray-500"} />
                  </button>
                  <button onClick={() => setView("grid-3")}>
                    <LayoutGrid className={view === "grid-3" ? "text-indigo-500" : "text-gray-500"} />
                  </button>
                  <button onClick={() => setView("grid-4")}>
                    <Table className={view === "grid-4" ? "text-indigo-500" : "text-gray-500"} />
                  </button>
                  <button onClick={() => setView("list")}>
                    <List className={view === "list" ? "text-indigo-500" : "text-gray-500"} />
                  </button>
                </div>

                {/* Search Bar */}
                <div className="flex items-center gap-2 flex-1 max-w-md">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const newSearchParams = new URLSearchParams(location.search);
                          if (searchQuery.trim()) {
                            newSearchParams.set('search', searchQuery.trim());
                          } else {
                            newSearchParams.delete('search');
                          }
                          navigate({ search: newSearchParams.toString() }, { replace: true });
                        }
                      }}
                      className="w-full pl-10 pr-10 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    {searchQuery && (
                      <button
                        onClick={() => {
                          setSearchQuery("");
                          const newSearchParams = new URLSearchParams(location.search);
                          newSearchParams.delete('search');
                          navigate({ search: newSearchParams.toString() }, { replace: true });
                        }}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      const newSearchParams = new URLSearchParams(location.search);
                      if (searchQuery.trim()) {
                        newSearchParams.set('search', searchQuery.trim());
                      } else {
                        newSearchParams.delete('search');
                      }
                      navigate({ search: newSearchParams.toString() }, { replace: true });
                    }}
                    className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Search
                  </button>
                </div>

                <select className="border border-gray-200 px-3 py-2 rounded-md text-sm">
                  <option>Default</option>
                  <option>Price Low to High</option>
                  <option>Price High to Low</option>
                </select>
              </div>

              {/* PRODUCTS */}
              {loading ? (
                <div className="text-center py-10">Loading products...</div>
              ) : (
                <div className={`grid gap-10 ${gridClass}`}>
                  {products.map((p) => (
                    <div
                      key={p.id}
                      className={`group relative ${
                        view === "list"
                          ? "flex gap-6 items-center border p-4 rounded-xl"
                          : "text-center"
                      }`}
                    >
                      {/* SALE - assuming if old_price exists and is higher */}
                      {p.old_price && p.old_price > p.price && (
                        <span className="absolute top-2 left-2 bg-pink-500 text-white text-xs px-2 py-1 rounded z-10">
                          SALE
                        </span>
                      )}

                      {/* IMAGE */}
                      <div className="relative rounded-2xl overflow-hidden p-6 w-full">
                        <Link to={`/product/${p.id}`}>
                          <img
                            src={p.image1 ? `http://localhost:3000${p.image1}` : '/placeholder.jpg'} // Fallback if no image
                            alt={p.product_name}
                            className="mx-auto transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                          />
                        </Link>

                        {/* HOVER ICONS (ALL PRODUCTS) */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition">
                          <div className="absolute right-4 top-4 flex flex-col gap-3">
                            <button
                              onClick={() => handleAddToCart(p)}
                              className="bg-white p-2 rounded-full shadow hover:bg-indigo-500 hover:text-white transition"
                              title="Add to Cart"
                            >
                              <ShoppingCart size={16} />
                            </button>
                            <button
                              className="bg-white p-2 rounded-full shadow hover:bg-indigo-500 hover:text-white transition"
                              title="Add to Wishlist"
                            >
                              <Heart size={16} />
                            </button>
                            <button
                              className="bg-white p-2 rounded-full shadow hover:bg-indigo-500 hover:text-white transition"
                              title="Compare"
                            >
                              <RefreshCcw size={16} />
                            </button>
                            <button
                              className="bg-white p-2 rounded-full shadow hover:bg-indigo-500 hover:text-white transition"
                              title="Quick View"
                            >
                              <Search size={16} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* INFO */}
                      <div className={view === "list" ? "text-left" : ""}>
                        <Link to={`/product/${p.id}`}>
                          <h3 className="mt-4 font-medium hover:text-indigo-500 cursor-pointer">
                            {p.product_name}
                          </h3>
                        </Link>

                        <div className="flex justify-center text-gray-300 my-1">
                          ★★★★★
                        </div>

                        <div className="flex justify-center gap-2">
                          <span className="text-pink-500 font-semibold">
                            ${Number(p.price).toFixed(2)}
                          </span>
                          {p.old_price && Number(p.old_price) > Number(p.price) && (
                            <span className="line-through text-gray-400">
                              ${Number(p.old_price).toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}
