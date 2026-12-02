import { useContext } from "react";
import { userContext } from "../context/UserContext";
import { Link, useLocation } from "react-router-dom";
import { orderContext } from "../context/OrderContext";

export default function Order() {
  const { userLoginData } = useContext(userContext);
  const location = useLocation();

  const { orderStore } = useContext(orderContext);



  console.log('orderStore', orderStore.payload);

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
                className={`border-b border-gray-200 px-5 py-4 text-sm transition ${location.pathname === "/profile" ? "border-l-4 border-[#003b5c] bg-gray-50 font-semibold text-[#003b5c]" : "text-gray-700 hover:bg-gray-50 hover:text-[#003b5c]"} `}
              >
                My Account
              </Link>

              <Link
                to="/wishlist"
                className={`border-b border-gray-200 px-5 py-4 text-sm transition ${location.pathname === "/wishlist" ? "border-l-4 border-[#003b5c] bg-gray-50 font-semibold text-[#003b5c]" : "text-gray-700 hover:bg-gray-50 hover:text-[#003b5c]"} `}
              >
                My Wishlist
              </Link>

              <Link
                to="/orders"
                className={`border-b border-gray-200 px-5 py-4 text-sm transition ${location.pathname === "/orders" ? "border-l-4 border-[#003b5c] bg-gray-50 font-semibold text-[#003b5c]" : "text-gray-700 hover:bg-gray-50 hover:text-[#003b5c]"} `}
              >
                My Order
              </Link>

              <Link
                to="/address"
                className={`border-b border-gray-200 px-5 py-4 text-sm transition ${location.pathname === "/address" ? "border-l-4 border-[#003b5c] bg-gray-50 font-semibold text-[#003b5c]" : "text-gray-700 hover:bg-gray-50 hover:text-[#003b5c]"} `}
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
              My Orders
            </h2>

            <div className="space-y-5">

              {/* ORDER 1 */}
              <div className="rounded-lg border border-gray-200 bg-white p-6">

                {/* ORDER HEADER */}
                <div className="mb-5 flex flex-col justify-between gap-3 border-b border-gray-200 pb-5 sm:flex-row sm:items-center">

                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Order ID
                    </p>

                    <p className="mt-1 font-semibold text-[#003b5c]">
                      #ORD-10001
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Order Date
                    </p>

                    <p className="mt-1 text-sm text-gray-700">
                      26 September 2026
                    </p>
                  </div>

                  {/* STATUS */}
                  <div className="flex items-center gap-2">
                    <span className="w-fit rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-600">
                      Delivered
                    </span>
                    <span className="w-fit rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600">
                      {orderStore?.payload?.paymentMethod}
                    </span>
                  </div>


                </div>


                {/* PRODUCTS */}
                {/* PRODUCTS */}
                <div className="space-y-4">

                  {
                    orderStore?.payload?.cartProduct?.map((cardItem) => (

                      <div
                        key={cardItem.id}
                        className="flex flex-col gap-4 rounded-md sm:flex-row sm:items-center"
                      >

                        {/* Product Image */}
                        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
                          <img
                            src={cardItem.thumbnail || cardItem.images?.[0]}
                            alt={cardItem.title}
                            className="h-full w-full object-contain"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1">
                          <h3 className="font-semibold text-[#003b5c]">
                            {cardItem.title}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            {cardItem.brand}
                          </p>

                          <div className="mt-2 flex items-center gap-4 text-sm">
                            <span className="text-gray-500">
                              Qty: {cardItem.quantity || 1}
                            </span>

                            <span>X</span>

                            <span className="font-semibold text-gray-700">
                              ${Number(cardItem.price).toFixed(2)}
                            </span>
                          </div>
                        </div>

                        {/* Product Total */}
                        <div className="text-left sm:text-right">
                          <p className="text-xs uppercase tracking-wide text-gray-400">
                            Total
                          </p>

                          <p className="mt-1 font-bold text-[#003b5c]">
                            $
                            {(
                              Number(cardItem.price) *
                              Number(cardItem.quantity || 1)
                            ).toFixed(2)}
                          </p>
                        </div>

                      </div>

                    ))
                  }

                </div>


                {/* ORDER FOOTER */}
                <div className="mt-5 flex flex-col justify-between gap-4 border-t border-gray-200 pt-5 sm:flex-row sm:items-center">

                  <div>
                    <span className="text-sm text-gray-500">
                      Total Amount
                    </span>

                    <p className="text-xl font-bold text-[#003b5c]">
                      ${orderStore?.payload?.Total}
                    </p>
                  </div>

                  <button
                    className="rounded-md border border-[#003b5c] px-5 py-2.5 text-sm font-semibold text-[#003b5c] transition hover:bg-[#003b5c] hover:text-white"
                  >
                    View Details
                  </button>

                </div>

              </div>

            </div>
          </main>

        </div>
      </div>
    </div>
  );
}
