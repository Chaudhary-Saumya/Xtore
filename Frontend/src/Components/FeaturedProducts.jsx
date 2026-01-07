import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Heart, Repeat, Search, ShoppingBag } from "lucide-react";
import productService from '../Services/productService';
import { useWishlist } from '../Services/wishlistService';
import { useNavigate } from 'react-router-dom';

// Data transformation function
const transformProduct = (backendProduct) => ({
  name: backendProduct.product_name,
  price: `$${backendProduct.price}`,
  oldPrice: backendProduct.old_price ? `$${backendProduct.old_price}` : null,
  rating: 5, // Default rating since backend doesn't have ratings
  sale: !!backendProduct.old_price,
  image: backendProduct.image1 || '/placeholder-image.jpg',
  backendData: backendProduct // Store original backend data for wishlist functionality
});

// Fisher-Yates shuffle algorithm for proper randomization
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  // Fetch and randomize products from backend
  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await productService.getAllProducts();
        if (response.success && response.data) {
          // Transform products
          const transformedProducts = response.data.map(transformProduct);
          // Randomize the products using Fisher-Yates shuffle
          const randomizedProducts = shuffleArray(transformedProducts);
          // Take a random subset (8 products) to show as featured
          const featuredCount = Math.min(8, randomizedProducts.length);
          const selectedProducts = randomizedProducts.slice(0, featuredCount);
          setProducts(selectedProducts);
        } else {
          setError('Failed to load featured products');
        }
      } catch (err) {
        console.error('Error fetching featured products:', err);
        setError('Failed to load featured products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="w-full mt-10">
        <h2 className="text-4xl font-bold mb-10">Featured Products</h2>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="w-full mt-10">
        <h2 className="text-4xl font-bold mb-10">Featured Products</h2>
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <p className="text-red-600 text-lg mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (products.length === 0) {
    return (
      <div className="w-full mt-10">
        <h2 className="text-4xl font-bold mb-10">Featured Products</h2>
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-500 text-lg">No featured products available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full mt-6 md:mt-10 px-4 md:px-0">
      {/* Title */}
      <h2 className="text-2xl md:text-4xl font-bold mb-6 md:mb-10">Featured Products</h2>

      <div className="relative">

        {/* Swiper */}
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          navigation={true}
          modules={[Navigation]}
          className="pb-12"
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
          }}
        >
          {products.map((item, index) => (
            <SwiperSlide key={`${item.name}-${index}`}>
              <div className="group relative">

                {/* SALE BADGE */}
                {item.sale && (
                  <span className="absolute top-4 left-4 z-10 bg-pink-500 text-white text-xs px-3 py-1 rounded-md">
                    SALE
                  </span>
                )}

                {/* Product Card */}
                <div className="
                  w-full rounded-2xl md:rounded-3xl p-4 md:p-6
                  transition-all duration-300 
                  bg-white 
                  group-hover:shadow-xl
                  group-hover:scale-[1.02] md:group-hover:scale-[1.03]
                ">
                  {/* Product Image */}
                  <div className="relative flex justify-center items-center">
                    <img
                      src={`http://localhost:3000${item.image}`}
                      alt={item.name}
                      className="w-32 h-32 md:w-40 md:h-40 object-contain"
                    />

                    {/* Hover Icons */}
                    <div className="
                      absolute right-3 top-3 opacity-0
                      group-hover:opacity-100
                      transition-all duration-300
                      flex flex-col gap-3
                    ">
                      <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer">
                        <ShoppingBag size={18} />
                      </div>
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          if (item.backendData) {
                            toggleWishlist(item.backendData);
                          }
                        }}
                        className={`w-10 h-10 shadow-md rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer transition-colors ${
                          item.backendData && isInWishlist(item.backendData.id)
                            ? 'bg-pink-100 text-pink-500'
                            : 'bg-white text-gray-600'
                        }`}
                      >
                        <Heart
                          size={18}
                          fill={item.backendData && isInWishlist(item.backendData.id) ? 'currentColor' : 'none'}
                        />
                      </div>
                      <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer">
                        <Repeat size={18} />
                      </div>
                      <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer">
                        <Search size={18} />
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <p
                    onClick={() => navigate(`/product/${item.backendData.id}`)}
                    className="mt-4 md:mt-6 text-center text-sm md:text-[18px] font-medium leading-tight cursor-pointer hover:text-pink-500 transition-colors px-2"
                  >
                    {item.name}
                  </p>

                  {/* Ratings */}
                  <div className="flex justify-center gap-1 mt-2 md:mt-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="text-sm md:text-base">
                        {i < item.rating ? "⭐" : "☆"}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="text-center mt-2">
                    <span className="text-pink-600 font-normal text-lg md:text-[20px]">
                      {item.price}
                    </span>

                    {item.oldPrice && (
                      <span className="text-gray-400 line-through text-sm md:text-[18px] ml-2 md:ml-3">
                        {item.oldPrice}
                      </span>
                    )}
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
