import axios from "axios";
import {
  MapPin,
  UserRound,
  ShoppingCart,
  Menu,
  X,
  Search,
} from "lucide-react";

import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { storeContext } from "../context/StoreContext";
import { userContext } from "../context/UserContext";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Header() {



  gsap.registerPlugin(useGSAP);

  useGSAP(() => {
    gsap.fromTo(
      ".hlogo",
      {
        opacity: 0,
        y: -100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
      }
    );
  });


  const navigate = useNavigate();
  const [userDropdown, setUserDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchBox, setSearchBox] = useState(false);
  const [search, setSearch] = useState("");

  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  const { cartProduct } = useContext(storeContext);
  const { userLoginData } = useContext(userContext);


  if (searchBox === true) {
    setTimeout(() => {
      setSearchBox(false)
    }, 10000);
  }

  function searchHandel(e) {
    if (e.key === "Enter") {
      if (!search) return;
      navigate(`/shop?search=${search}`);
      setSearch("");
    }
  }

  function getLocation() {
    if (!navigator.geolocation) {
      console.log("Geolocation is not supported by this browser.");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        axios.get(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`)
          .then((response) => setLocation(response.data?.display_name))
          .catch((error) => console.log(error))
          .finally(() => setLoading(false))
      }
    )
  }


  return (
    <header className="w-full border-t-2 border-slate-800 bg-white shadow-lg shadow-[#555c6517] sticky top-0 z-999">
      {/* Desktop Header */}
      <div className=" hidden lg:flex h-18 items-center justify-between px-30 xl:px-20">

        {/* Left Menu */}
        <nav className="flex items-center gap-10">
          <Link
            to="/"
            className="text-[16px] font-bold tracking-widest text-slate-800 hover:text-sky-600"
          >
            HOME
          </Link>

          <Link
            to="/shop"
            className="text-[16px] font-bold tracking-widest text-slate-800 hover:text-sky-600"
          >
            SHOP
          </Link>

          <div>
            <Search onClick={() => setSearchBox(!searchBox)} />
          </div>
        </nav>

        {/* Search Box */}


        {

          searchBox &&

          <div className="absolute top-18.5 left-0  w-full px-30 xl:px-20 py-2">
            <div className="relative flex items-center ">
              <input
                onChange={(e) => setSearch(e.target.value)}
                value={search}
                onKeyDown={searchHandel}
                type="text"
                className="border-2 bg-white border-1 outline-none focus:outline-none focus:ring-0 w-full p-4" placeholder="Search"></input>
              <span className="absolute right-5" onClick={() => setSearchBox(!searchBox)}><X /></span>
            </div>
          </div>

        }


        {/* Center Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 hlogo">
          <a href="" lassName="text-3xl font-bold tracking-wider text-slate-800">
            <img src="src/assets/logo.svg" alt="" />
          </a>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-7">

          {/* Location */}
          <div
            onClick={getLocation}
            className=" relative flex items-center gap-2 text-sm font-medium text-slate-800 hover:text-sky-600 group">
            <MapPin size={21} strokeWidth={1.6} />

            <span className="max-w-[180px] truncate">
              {loading ? "Searching...." : location || "Select Location"}
            </span>

            {/* Full Address Dropdown */}
            {location && (
              <div className="absolute top-full right-0 mt-2 w-[350px] bg-white border border-gray-200 rounded-lg shadow-lg p-4 hidden group-hover:block z-500">
                <p className="text-xs text-gray-500 mb-1">
                  Your Location
                </p>

                <p className="text-sm text-gray-800 leading-5">
                  {location}
                </p>
              </div>
            )}
          </div>



          {/* User */}
          <div className="relative">
            <button
              onClick={() => setUserDropdown(!userDropdown)}
              aria-label="Account"
              className="flex items-center gap-2 text-slate-800 hover:text-sky-600"
            >
              <UserRound size={22} strokeWidth={1.6} />

              {userLoginData && (
                <span>{userLoginData.firstName}</span>
              )}
            </button>

            {/* User Dropdown */}
            {userDropdown && (
              <div className="absolute right-0 top-full mt-3 w-52 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">

                {userLoginData ? (
                  <>
                     

                    <Link
                      to="/profile"
                      // onClick={() => setUserDropdown(false)}
                      className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      My Profile
                    </Link>

                    <Link
                      to="/orders"
                      // onClick={() => setUserDropdown(false)}
                      className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      My Orders
                    </Link>

                    <button
                      onClick={() => {
                        // logout logic
                        localStorage.removeItem("accessToken");
                        window.location.reload();
                      }}
                      className="w-full rounded-md px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setUserDropdown(false)}
                      className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      Login
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setUserDropdown(false)}
                      className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      Profile
                    </Link>

                    <Link
                      to="/register"
                      onClick={() => setUserDropdown(false)}
                      className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>





          {/* Cart */}
          <Link to="/cart"
            aria-label="Cart"
            className="relative text-slate-800 hover:text-sky-600"
          >
            <ShoppingCart size={23} strokeWidth={1.6} />

            {/* Cart Count */}
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-sky-600 text-[16px] font-bold text-white">
              {cartProduct.length || 0}
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="flex h-20 items-center justify-between px-5 lg:hidden">

        {/* Hamburger */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="text-slate-800"
        >
          {mobileMenu ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>

        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-bold tracking-wider text-slate-800"
        >
          YOUR<span className="text-sky-600">STORE</span>
        </a>

        {/* Cart */}
        <button className="relative text-slate-800">
          <ShoppingCart size={23} />

          <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-sky-600 text-[10px] text-white">
            2
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="border-t border-slate-200 bg-white px-5 py-6 lg:hidden">

          <nav className="flex flex-col gap-5">

            <a
              href="/"
              className="text-sm font-semibold tracking-widest text-slate-800"
            >
              HOME
            </a>

            <a
              href="/shop"
              className="text-sm font-semibold tracking-widest text-slate-800"
            >
              SHOP
            </a>

            <button className="flex items-center gap-2 text-left text-sm font-semibold tracking-wide text-slate-800">
              <MapPin size={19} />
              Select Location
            </button>

            <button className="flex items-center gap-2 text-left text-sm font-semibold tracking-wide text-slate-800">
              <UserRound size={19} />
              Account
            </button>

          </nav>
        </div>
      )}
    </header>
  );

}