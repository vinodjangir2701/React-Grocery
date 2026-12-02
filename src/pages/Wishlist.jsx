import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { userContext } from "../context/UserContext";
import { storeContext } from "../context/StoreContext";
import { wishlistContext } from "../context/WishlistContext";

export default function Wishlist() {

  const { userLoginData } = useContext(userContext);
  const {addToCart} = useContext(storeContext);
  const location = useLocation();

  const { wishcartProduct } = useContext( wishlistContext );
  const { removeFromWishlist } = useContext( wishlistContext );


  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12">

        {/* Page Heading */}
        <h1 className="mb-10 text-3xl font-bold tracking-widest text-[#003b5c]">
          Welcome, {userLoginData.firstName + " " + userLoginData.lastName}
        </h1>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-[260px_1fr]">

          {/* LEFT SIDEBAR */}
          <aside>
            <nav className="flex flex-col">

              <Link
                to="/profile"
                className={`border-b border-gray-200 px-5 py-4 text-sm transition ${ location.pathname === "/profile" ? "border-l-4 border-[#003b5c] bg-gray-50 font-semibold text-[#003b5c]" : "text-gray-700 hover:bg-gray-50 hover:text-[#003b5c]" } `}
              >
                My Account
              </Link>

              <Link
                to="/wishlist"
                className={`border-b border-gray-200 px-5 py-4 text-sm transition ${ location.pathname === "/wishlist" ? "border-l-4 border-[#003b5c] bg-gray-50 font-semibold text-[#003b5c]" : "text-gray-700 hover:bg-gray-50 hover:text-[#003b5c]" } `}
              >
                My Wishlist
              </Link>

              <Link
                to="/orders"
                className={`border-b border-gray-200 px-5 py-4 text-sm transition ${ location.pathname === "/orders" ? "border-l-4 border-[#003b5c] bg-gray-50 font-semibold text-[#003b5c]" : "text-gray-700 hover:bg-gray-50 hover:text-[#003b5c]" } `}
              >
                My Order
              </Link>

              <Link
                to="/address"
                className={`border-b border-gray-200 px-5 py-4 text-sm transition ${ location.pathname === "/address" ? "border-l-4 border-[#003b5c] bg-gray-50 font-semibold text-[#003b5c]" : "text-gray-700 hover:bg-gray-50 hover:text-[#003b5c]" } `}
              >
                Address
              </Link>

              <button
                onClick={() => {
                  // logout logic
                  localStorage.removeItem("accessToken");

                }}
                className="border-b border-gray-200 px-5 py-4 text-left text-sm text-gray-700 transition hover:bg-gray-50 hover:text-red-600"
              >
                Logout
              </button>

            </nav>
          </aside>

          {/* RIGHT CONTENT */}
          <main>
            <h2 className="mb-6 text-xl font-semibold text-[#003b5c]">
              My Wishlist
            </h2>

            <div className="rounded-lg border border-gray-200 bg-white p-6">

              {wishcartProduct.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                  {wishcartProduct.map((item) => (
                    <div
                      key={item.id}
                      className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-md"
                    >

                      {/* REMOVE BUTTON */}
                      <button
                        onClick={() => removeFromWishlist(item)}
                        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-500 shadow-sm transition hover:text-red-500"
                      >
                        ×
                      </button>

                      {/* PRODUCT IMAGE */}
                      <div className="flex h-52 items-center justify-center bg-gray-50 p-5">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                        />
                      </div>

                      {/* PRODUCT DETAILS */}
                      <div className="p-4">

                        <p className="mb-1 text-xs uppercase tracking-wide text-gray-400">
                          {item.category}
                        </p>

                        <h3 className="mb-2 line-clamp-2 text-base font-semibold text-[#003b5c]">
                          {item.title}
                        </h3>

                        <div className="mb-4 flex items-center justify-between">

                          <span className="text-lg font-bold text-gray-900">
                            ${item.price}
                          </span>

                          <span className="text-sm text-yellow-500">
                            ★ {item.rating}
                          </span>

                        </div>

                        {/* ADD TO CART */}
                        <button
                          onClick={() => addToCart(item, { qty: 1 })}
                          className="w-full rounded-md bg-[#003b5c] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#002b43]"
                        >
                          Move to Cart
                        </button>

                      </div>
                    </div>
                  ))}

                </div>
              ) : (
                /* EMPTY WISHLIST */
                <div className="flex min-h-[300px] flex-col items-center justify-center text-center">

                  <div className="mb-4 text-5xl">
                    ♡
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-[#003b5c]">
                    Your Wishlist is Empty
                  </h3>

                  <p className="text-sm text-gray-500">
                    Save your favorite products here and find them easily later.
                  </p>

                </div>
              )}

            </div>
          </main>

        </div>
      </div>
    </div>
  )
}
