import { Link, useLocation } from "react-router-dom";
import { userContext } from "../context/UserContext";
import { useContext } from "react";

export default function MyProfile() {

  const { userLoginData } = useContext(userContext);
  const location = useLocation();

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
              My Account
            </h2>

            <div className="rounded-lg border border-gray-200 bg-white p-6">

              {/* PROFILE HEADER */}
              <div className="mb-8 flex items-center gap-5 border-b border-gray-200 pb-6">
                <img
                  src={userLoginData.image}
                  alt={`${userLoginData.firstName} ${userLoginData.lastName}`}
                  className="h-24 w-24 rounded-full object-cover"
                />

                <div>
                  <h3 className="text-xl font-semibold text-[#003b5c]">
                    {userLoginData.firstName} {userLoginData.lastName}
                  </h3>

                  <p className="mt-1 text-gray-500">
                    @{userLoginData.username}
                  </p>
                </div>
              </div>

              {/* USER DETAILS */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                {/* First Name */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-500">
                    First Name
                  </label>

                  <div className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800">
                    {userLoginData.firstName}
                  </div>
                </div>

                {/* Last Name */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-500">
                    Last Name
                  </label>

                  <div className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800">
                    {userLoginData.lastName}
                  </div>
                </div>

                {/* Username */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-500">
                    Username
                  </label>

                  <div className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800">
                    {userLoginData.username}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-500">
                    Email
                  </label>

                  <div className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800">
                    {userLoginData.email}
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-500">
                    Gender
                  </label>

                  <div className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 capitalize text-gray-800">
                    {userLoginData.gender}
                  </div>
                </div>

                {/* User ID */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-500">
                    User ID
                  </label>

                  <div className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800">
                    #{userLoginData.id}
                  </div>
                </div>

              </div>
            </div>
          </main>

        </div>
      </div>
    </div>
  );
};

