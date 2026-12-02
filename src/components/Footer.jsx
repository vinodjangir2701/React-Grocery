import { ChevronUp, Music2, Send } from "lucide-react";
import { BsInstagram } from "react-icons/bs";

export default function Footer() {

  function goToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
     <footer className="relative bg-white text-[#003b5c]">

      {/* Main Footer */}
      <div className="mx-auto max-w-[1500px] px-6 py-16 md:px-10 lg:px-16">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-16">

          {/* SHOP */}
          <div>
            <h3 className="mb-7 text-[15px] font-normal tracking-wide text-[#aabfca]">
              SHOP
            </h3>

            <ul className="space-y-6">
              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  Instant Bone Broth
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  Collagen Drink Mix
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  Find In Store
                </a>
              </li>
            </ul>
          </div>


          {/* ABOUT */}
          <div>
            <h3 className="mb-7 text-[15px] font-normal tracking-wide text-[#aabfca]">
              ABOUT
            </h3>

            <ul className="space-y-6">
              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  Our Story
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  Recipes
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  Blog
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>


          {/* HELP */}
          <div>
            <h3 className="mb-7 text-[15px] font-normal tracking-wide text-[#aabfca]">
              HELP
            </h3>

            <ul className="space-y-6">
              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  Contact Us
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  FAQ
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  My Account
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-[17px] leading-6 tracking-[0.18em] transition hover:text-orange-500"
                >
                  First Responder &<br />
                  Military
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-[17px] tracking-[0.18em] transition hover:text-orange-500"
                >
                  Accessibility
                </a>
              </li>
            </ul>
          </div>


          {/* NEWSLETTER */}
          <div>
            <h2 className="text-[25px] font-bold leading-tight text-[#e99842]">
              Save up to 20% off your first order
            </h2>

            <p className="mt-3 text-[17px] text-[#003b5c]">
              plus exclusive offers, and perks!
            </p>

            {/* Email Form */}
            <form className="relative mt-8">

              <input
                type="email"
                placeholder="Enter your email"
                className="h-[78px] w-full rounded-full border border-[#eadfd6] bg-white px-9 pr-20 text-[15px] outline-none placeholder:text-[#aabfca] focus:border-[#e99842]"
              />

              <button
                type="submit"
                className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#e85f32] text-white transition hover:scale-105"
              >
                <Send
                  size={21}
                  strokeWidth={2}
                  className="-rotate-12"
                />
              </button>

            </form>


            {/* Social Icons */}
            <div className="mt-14 flex items-center gap-7">

              <a
                href="#"
                aria-label="Instagram"
                className="transition hover:text-[#e85f32]"
              >
                <BsInstagram size={24} strokeWidth={2} />
              </a>

              <a
                href="#"
                aria-label="TikTok"
                className="transition hover:text-[#e85f32]"
              >
                <Music2 size={24} strokeWidth={2.5} />
              </a>

            </div>
          </div>

        </div>


        {/* Legal Links */}
        <div className="mt-20 flex flex-wrap justify-center gap-x-24 gap-y-6 border-b border-[#dce4e8] pb-10">

          <a
            href="#"
            className="text-[16px] tracking-[0.15em] text-[#b1c3cc] transition hover:text-[#003b5c]"
          >
            Terms of Service
          </a>

          <a
            href="#"
            className="text-[16px] tracking-[0.15em] text-[#b1c3cc] transition hover:text-[#003b5c]"
          >
            Privacy Policy
          </a>

          <a
            href="#"
            className="text-[16px] tracking-[0.15em] text-[#b1c3cc] transition hover:text-[#003b5c]"
          >
            Online Seller Policy
          </a>

        </div>


        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-6 pt-8 md:flex-row">

          <p className="text-sm text-[#9eb4c0]">
            © 2026 Your Store. All rights reserved
          </p>


          {/* Go Up */}
          <button
            onClick={goToTop}
            className="group flex items-center gap-4"
          >

            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#e85f32] text-[#003b5c] transition group-hover:bg-[#e85f32] group-hover:text-white">
              <ChevronUp size={22} />
            </span>

            <span className="text-[16px] tracking-wide text-[#003b5c]">
              Go Up
            </span>

          </button>

        </div>

      </div>


      {/* Floating Discount Button */}
      {/* <button
        className="fixed bottom-4 left-4 z-50 rounded-full bg-[#003b5c] px-8 py-4 text-sm font-bold tracking-wider text-white shadow-lg"
      >
        UP TO 20% OFF
      </button> */}

    </footer>
  )
}
