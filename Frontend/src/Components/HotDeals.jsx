import { useState, useEffect } from "react";
import { AlarmClock, Heart } from "lucide-react";
import productService from '../Services/productService';
import { useWishlist } from '../Services/wishlistService';
import { useNavigate } from 'react-router-dom';

// Data transformation function for hot deals
const transformProduct = (backendProduct) => {
  const discountPercentage = backendProduct.old_price 
    ? Math.round(((backendProduct.old_price - backendProduct.price) / backendProduct.old_price) * 100)
    : 0;

  return {
    discount: discountPercentage > 0 ? `-${discountPercentage}%` : null,
    name: backendProduct.product_name,
    price: `$${backendProduct.price}`,
    oldPrice: backendProduct.old_price ? `$${backendProduct.old_price}` : null,
    rating: 5, // Default rating since backend doesn't have ratings
    image: backendProduct.image1 || '/placeholder-image.jpg',
    backendData: backendProduct // Store original backend data for wishlist functionality
  };
};

export default function HotDeals() {
  const [timer, setTimer] = useState({
    days: 68,
    hours: 8,
    minutes: 23,
    seconds: 54,
  });

  const [hotDeals, setHotDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  // Timer countdown logic
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Fetch hot deals from backend (products with discounts only)
  useEffect(() => {
    const fetchHotDeals = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await productService.getAllProducts();
        if (response.success && response.data) {
          // Filter products that have discounts (old_price exists)
          const productsWithDiscounts = response.data.filter(product => product.old_price);
          // Transform and set hot deals
          const transformedHotDeals = productsWithDiscounts.map(transformProduct);
          setHotDeals(transformedHotDeals);
        } else {
          setError('Failed to load hot deals');
        }
      } catch (err) {
        console.error('Error fetching hot deals:', err);
        setError('Failed to load hot deals. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchHotDeals();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="w-full mt-12">
        <div className="flex justify-between items-center mb-6 px-2">
          <h2 className="text-4xl font-bold">
            <span className="text-pink-600">Hot Deals!</span> Get Our Best Price
          </h2>
        </div>
        <div className="border-2 border-[#6c62ff] rounded-3xl relative">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="w-full mt-12">
        <div className="flex justify-between items-center mb-6 px-2">
          <h2 className="text-4xl font-bold">
            <span className="text-pink-600">Hot Deals!</span> Get Our Best Price
          </h2>
        </div>
        <div className="border-2 border-[#6c62ff] rounded-3xl relative">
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
      </div>
    );
  }

  // Empty state
  if (hotDeals.length === 0) {
    return (
      <div className="w-full mt-12">
        <div className="flex justify-between items-center mb-6 px-2">
          <h2 className="text-4xl font-bold">
            <span className="text-pink-600">Hot Deals!</span> Get Our Best Price
          </h2>
        </div>
        <div className="border-2 border-[#6c62ff] rounded-3xl relative">
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500 text-lg">No hot deals available at the moment</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full mt-8 md:mt-12 px-4 md:px-0">

      {/* Title Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 md:gap-0 px-2">
        <h2 className="text-2xl md:text-4xl font-bold">
          <span className="text-pink-600">Hot Deals!</span> Get Our Best Price
        </h2>

        <span className="underline text-sm md:text-[18px] cursor-pointer">
          + See All Products
        </span>
      </div>

      {/* Purple Border Box */}
      <div className="border-2 border-[#6c62ff] rounded-2xl md:rounded-3xl relative">

        <div className="flex flex-col md:flex-row">

          {/* Countdown Sidebar */}
          <div className="w-full md:w-[110px] bg-[#6c62ff] text-white rounded-t-2xl md:rounded-l-3xl md:rounded-t-none py-4 md:py-2 flex flex-row md:flex-col items-center justify-center md:justify-start gap-4 md:gap-6 px-4 md:px-0">

            <AlarmClock size={40} className="md:w-[60px] md:h-[60px]" />

            {/* Time Blocks - Mobile: Horizontal, Desktop: Vertical */}
            <div className="flex md:flex-col gap-4 md:gap-6">
            <div className="text-center">
                <p className="text-xl md:text-3xl font-bold">{timer.days}</p>
                <p className="text-xs md:text-sm">DAYS</p>
            </div>

            <div className="text-center">
                <p className="text-xl md:text-3xl font-bold">{timer.hours}</p>
                <p className="text-xs md:text-sm">HOURS</p>
            </div>

            <div className="text-center">
                <p className="text-xl md:text-3xl font-bold">{timer.minutes}</p>
                <p className="text-xs md:text-sm">MINUTES</p>
            </div>

            <div className="text-center">
                <p className="text-xl md:text-3xl font-bold">{timer.seconds}</p>
                <p className="text-xs md:text-sm">SECONDS</p>
              </div>
            </div>
          </div>

          {/* Product List (NO CAROUSEL ARROWS) */}
          <div className="flex flex-1 justify-start gap-4 md:gap-16 overflow-x-auto py-6 md:py-10 px-2 scrollbar-hide">

            {hotDeals.map((item, index) => (
              <div
                key={index}
                className="group w-[180px] md:w-[230px] text-center cursor-pointer relative flex-shrink-0"
              >
                {/* Discount Badge */}
                {item.discount && (
                  <span className="absolute bg-pink-500 text-white text-xs px-2 md:px-3 py-1 rounded-md z-10 mt-2 left-2 md:left-auto">
                    {item.discount}
                  </span>
                )}

                {/* Product Image */}
                <div className="relative mx-auto my-2 md:my-4">
                  <img
                    onClick={() => navigate(`/product/${item.backendData.id}`)}
                    src={`http://localhost:3000${item.image}`}
                    alt={item.name}
                    className="w-[120px] h-[120px] md:w-[150px] md:h-[150px] object-contain mx-auto
                    transition-all duration-300 group-hover:scale-110 cursor-pointer"
                  />
                  
                  {/* Wishlist Heart Icon */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (item.backendData) {
                        toggleWishlist(item.backendData);
                      }
                    }}
                    className={`absolute top-2 right-2 w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center transition-all ${
                      item.backendData && isInWishlist(item.backendData.id) 
                        ? 'bg-pink-500 text-white' 
                        : 'bg-white text-gray-600 hover:bg-pink-50'
                    }`}
                  >
                    <Heart 
                      size={14}
                      className="md:w-4 md:h-4"
                      fill={item.backendData && isInWishlist(item.backendData.id) ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                {/* Product Title */}
                <p className="text-sm md:text-lg font-semibold mt-2 leading-tight px-2">
                  {item.name}
                </p>

                {/* Ratings */}
                <div className="flex justify-center gap-1 mt-2 md:mt-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-sm">
                      {i < item.rating ? "⭐" : "☆"}
                    </span>
                  ))}
                </div>

                {/* Price */}
                <div className="mt-2">
                  <span className="text-pink-600 font-bold text-lg md:text-xl">
                    {item.price}
                  </span>

                  {item.oldPrice && (
                    <span className="text-gray-400 line-through ml-1 md:ml-2 text-sm md:text-lg">
                      {item.oldPrice}
                    </span>
                  )}
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}
