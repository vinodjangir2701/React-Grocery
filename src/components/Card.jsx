import { Link } from "react-router-dom";
import { FaStar, FaHeart, FaShoppingCart } from "react-icons/fa";
import { useContext } from "react";
import { storeContext } from "../context/StoreContext";
import { wishlistContext } from "../context/WishlistContext";

const ProductCard = ({ productsCard }) => {
  const discountedPrice =
    productsCard.price -
    (productsCard.price * productsCard.discountPercentage) / 100;

  const priceParts = discountedPrice.toFixed(2).split(".");
  const { addToCart } = useContext(storeContext);
  
  const { addToWishlist } = useContext( wishlistContext );

  
   

  return (
    <div className="group w-full max-w-[300px] overflow-hidden rounded-[14px] border border-[#003452]/10 bg-white hover:transform hover:translate-y-1 transition duration-300">

      {/* ================= IMAGE ================= */}
      
        <div className="relative flex h-[300px] items-center justify-center bg-[#f0f0ef13] border-b-1 border-[#003452]/10 px-7 py-6">

          {/* Discount */}
          {productsCard.discountPercentage > 0 && (
            <span className="absolute left-4 top-4 z-10 rounded-full bg-[#ee2b37] px-2.5 py-0.5 text-[14px] font-bold text-white">
              {Math.round(productsCard.discountPercentage)}% OFF
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={() => addToWishlist(
              {
                ...productsCard,
                quantity: 1
              }
            )}
            className="absolute right-4 top-4 z-10 text-[#d7d7d7] transition-colors duration-200 hover:text-[#ee2b37]"
          >
            <FaHeart size={22} />
          </button>

          {/* Rating */}
          <div className="absolute left-3 bottom-0 z-10 mb-2 flex items-center justify-center gap-2">

            <FaStar
              size={22}
              className="text-[#f5bd3d]"
            />

            <span className="text-[19px] font-semibold text-[#003452]">
              {productsCard.rating.toFixed(1)}
            </span>

            <span className="text-[19px] text-[#9aa0a6]">
              ({productsCard.reviews?.length || 0})
            </span>

          </div>
          
          <Link to={`/product/${productsCard.id}`}>
          {/* Product Image */}
          <img
            src={productsCard.images[0]}
            alt={productsCard.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          </Link>
        </div>
      

      {/* ================= CONTENT ================= */}
      <div className="px-4 pb-5 pt-3 text-center">

        {/* Product Name */}
        <Link to={`/product/${productsCard.id}`}>
          <h2 className="truncate text-[18px] font-bold leading-[1.2] text-[#003452]">
            {productsCard.title}
          </h2>
        </Link>



        {/* ================= PRICE ================= */}
        <div className="flex items-end justify-center gap-2 mt-4">

          {/* Main Price */}
          <span className="font-bold leading-none text-[#003452]">

            <span className="text-[28px]">
              ${priceParts[0]}
            </span>

            <sup className="relative -top-1 pl-0.5 text-[17px] font-medium">
              {priceParts[1]}
            </sup>

          </span>

          {/* Original Price */}
          {productsCard.discountPercentage > 0 && (
            <span className="mb-0 text-[18px] font-medium text-[#9aa0a6] line-through">
              ${productsCard.price.toFixed(2)}
            </span>
          )}

        </div>

        {/* ================= ADD TO CART ================= */}
        <button
          onClick={() => addToCart(
            {
              ...productsCard,
              quantity: 1
            }

          )}
          className="mt-5 flex h-[44px] w-full items-center justify-center gap-3 rounded-full bg-[#003b5c] text-[18px] font-bold text-white transition-all duration-300 hover:bg-[#ee2b37] active:scale-[0.97]"
        >
          <FaShoppingCart size={18} />
          Add To Cart
        </button>

      </div>
    </div>
  );
};

export default ProductCard;