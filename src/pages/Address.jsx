import { Link, useLocation } from "react-router-dom";
import { userContext } from "../context/UserContext";
import { addressContext } from "../context/AddressContext";
import { useContext, useState } from "react";
import { X } from "lucide-react";
// import AddressForm from "../components/AddressForm";

export default function Address() {
  const { userLoginData } = useContext(userContext);
  const location = useLocation();
  const [model, setModel] = useState(false);

  const { addressStore } = useContext(addressContext);
  const { address } = useContext(addressContext);

  function addressHandel(e) {
    e.preventDefault();

    const addressData = {
      addressType: e.target.addressType.value,
      fullName: e.target.fullName.value,
      address: e.target.address.value,
      city: e.target.city.value,
      state: e.target.state.value,
      pincode: e.target.pincode.value,
      phone: e.target.phone.value,
    };
    addressStore(addressData);
  }



  return (
    <div className="relative min-h-screen bg-white">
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
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-[#003b5c]">
                My Address
              </h2>

              <button
                onClick={() => setModel(!model)}
                className="rounded-md bg-[#003b5c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#002b43]"
              >
                + Add New Address
              </button>
            </div>



            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {
                address.map((address, index) => (
                  <div key ={index} className="rounded-lg border border-gray-200 bg-white p-6">

                    {/* CARD HEADER */}
                    <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-4">

                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-[#003b5c]">
                          📍
                        </div>

                        <div>
                          <h3 className="font-semibold text-[#003b5c]">
                            {address.addressType}
                          </h3>

                          <span className="text-xs text-gray-500">
                            Default Address
                          </span>
                        </div>
                      </div>

                      {/* EDIT */}
                      <button
                        className="text-sm font-medium text-[#003b5c] hover:underline"
                      >
                        Edit
                      </button>

                    </div>


                    {/* ADDRESS DETAILS */}
                    <div className="space-y-2 text-sm text-gray-600">

                      <p className="font-semibold text-gray-800">
                        {userLoginData.firstName} {userLoginData.lastName}
                      </p>

                      <p>
                        {address.address}
                      </p>

                      <p>
                        {address.city}, {address.state} - {address.pincode}
                      </p>

                      <p>
                        India
                      </p>

                      <p className="pt-2">
                        <span className="font-medium text-gray-800">
                          Phone:
                        </span>{" "}
                        {address.phone}
                      </p>

                    </div>


                    {/* ACTIONS */}
                    <div className="mt-5 flex gap-3 border-t border-gray-200 pt-5">

                      <button
                        className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-[#003b5c] hover:text-[#003b5c]"
                      >
                        Edit
                      </button>

                      <button
                        className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-red-500 hover:text-red-500"
                      >
                        Delete
                      </button>

                    </div>

                  </div>
                ))
              }


        </div>
      </main>

    </div>
    </div >

    {/* MODAL OVERLAY */ }

  {
    model &&
      <div className="fixed inset-0 z-50 overflow-y-auto scrollbar-none bg-black/40">

        {/* MODAL POSITION */}
        <div className="relative flex min-h-screen mt-20 items-center justify-center p-6 ">

          {/* FORM */}
          <div className="w-full max-w-[600px] rounded-lg bg-white shadow-xl">

            {/* FORM HEADER */}
            <div className="border-b border-gray-200 px-6 py-5">
              <h2 className="text-xl font-semibold text-[#003b5c]">
                Add New Address
              </h2>
            </div>

            {/* SCROLLABLE FORM CONTENT */}
            <div className="max-h-[calc(100vh-140px)] overflow-y-auto px-6 py-6">

              <form className="space-y-6" onSubmit={addressHandel}>

                {/* ADDRESS TYPE */}
                <div>
                  <label className="mb-3 block text-lg font-medium text-[#003b5c]">
                    Address Type
                  </label>

                  <div className="flex gap-3">
                    <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-5 py-3">
                      <input
                        type="radio"
                        name="addressType"
                        value="Home"
                        className="accent-[#003b5c]"
                      />
                      <span>Home</span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-5 py-3">
                      <input
                        type="radio"
                        name="addressType"
                        value="Office"
                        className="accent-[#003b5c]"
                      />
                      <span>Office</span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-5 py-3">
                      <input
                        type="radio"
                        name="addressType"
                        value="Other"
                        className="accent-[#003b5c]"
                      />
                      <span>Other</span>
                    </label>
                  </div>
                </div>


                {/* FULL NAME */}
                <div>
                  <label className="mb-3 block text-lg font-medium text-[#003b5c]">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter full name"
                    className="w-full rounded-lg border border-gray-300 px-5 py-4 outline-none focus:border-[#003b5c]"
                  />
                </div>


                {/* ADDRESS */}
                <div>
                  <label className="mb-3 block text-lg font-medium text-[#003b5c]">
                    Address
                  </label>

                  <input
                    type="text"
                    name="address"
                    placeholder="House number, street name..."
                    className="w-full rounded-lg border border-gray-300 px-5 py-4 outline-none focus:border-[#003b5c]"
                  />
                </div>


                {/* CITY + STATE */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                  <div>
                    <label className="mb-3 block text-lg font-medium text-[#003b5c]">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      placeholder="Enter city"
                      className="w-full rounded-lg border border-gray-300 px-5 py-4 outline-none focus:border-[#003b5c]"
                    />
                  </div>

                  <div>
                    <label className="mb-3 block text-lg font-medium text-[#003b5c]">
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      placeholder="Enter state"
                      className="w-full rounded-lg border border-gray-300 px-5 py-4 outline-none focus:border-[#003b5c]"
                    />
                  </div>

                </div>


                {/* PINCODE + PHONE */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                  <div>
                    <label className="mb-3 block text-lg font-medium text-[#003b5c]">
                      Pincode
                    </label>

                    <input
                      type="text"
                      name="pincode"
                      placeholder="302017"
                      className="w-full rounded-lg border border-gray-300 px-5 py-4 outline-none focus:border-[#003b5c]"
                    />
                  </div>

                  <div>
                    <label className="mb-3 block text-lg font-medium text-[#003b5c]">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="9876543210"
                      className="w-full rounded-lg border border-gray-300 px-5 py-4 outline-none focus:border-[#003b5c]"
                    />
                  </div>

                </div>


                {/* BUTTONS */}
                <div className="flex justify-end gap-3 pt-2">

                  <button
                    type="button"
                    onClick={() => setModel(false)}
                    className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-600"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-[#003b5c] px-7 py-3 font-semibold text-white"
                  >
                    Save Address
                  </button>

                </div>
              </form>
            </div>
          </div>


          <button
            onClick={() => setModel(false)}
            type="button"
            className="absolute right-[25%] top-7 flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition bg-white text-red-500 hover:text-black"
          >
            <X size={26} />
          </button>

        </div>

      </div>
  }

  </div >
);
}
