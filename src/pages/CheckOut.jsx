import { useContext, useState } from "react";
import { userContext } from "../context/UserContext";
import { storeContext } from "../context/StoreContext";
import { orderContext } from "../context/OrderContext";
import { useNavigate } from "react-router-dom";

export default function CheckOut() {
  const { userLoginData } = useContext(userContext);
  const { cartProduct } = useContext(storeContext);
  const { orderData } = useContext(orderContext);
  const navigate = useNavigate();

  const checkOutSubTotal = cartProduct?.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)
  const Tax = (checkOutSubTotal * (18 / 100)).toFixed(2);

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [shippingAddress, setShippingAddress] = useState({});

  // const {
  //   firstName,
  //   lastName,
  //   email,    
  //   phone
  // } = userLoginData




  return (
    <div className="min-h-screen bg-gray-50">

      {/* PAGE CONTAINER */}
      <div className="mx-auto max-w-6xl px-6 py-12">

        {/* PAGE TITLE */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-wide text-[#003b5c]">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Complete your order by providing your details below.
          </p>
        </div>


        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]">


          {/* ================================================= */}
          {/* LEFT SIDE */}
          {/* ================================================= */}

          <div className="space-y-6">


            {/* CUSTOMER INFORMATION */}
            <div className="rounded-lg border border-gray-200 bg-white p-6">

              <h2 className="mb-6 text-lg font-semibold text-[#003b5c]">
                Customer Information
              </h2>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* FIRST NAME */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    First Name
                  </label>

                  <input
                    type="text"
                    value={userLoginData?.firstName || ""}
                    readOnly
                    className="w-full rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none"
                  />
                </div>


                {/* LAST NAME */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Last Name
                  </label>

                  <input
                    type="text"
                    value={userLoginData?.lastName || ""}
                    readOnly
                    className="w-full rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none"
                  />
                </div>


                {/* EMAIL */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={userLoginData?.email || ""}
                    readOnly
                    className="w-full rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none"
                  />
                </div>

              </div>

            </div>


            {/* ================================================= */}
            {/* SHIPPING ADDRESS */}
            {/* ================================================= */}

            <div className="rounded-lg border border-gray-200 bg-white p-6">

              <div className="mb-6 flex items-center justify-between">

                <h2 className="text-lg font-semibold text-[#003b5c]">
                  Shipping Address
                </h2>



              </div>


              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* ADDRESS */}
                <div className="md:col-span-2">

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Address
                  </label>

                  <input
                    onChange={(e) => setShippingAddress({ ...shippingAddress, shipAddress: e.target.value })}
                    type="text"
                    value={shippingAddress?.shipAddress || ""}
                    placeholder="House number, street name..."
                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#003b5c]"
                  />

                </div>


                {/* CITY */}
                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    City
                  </label>

                  <input
                    onChange={(e) => setShippingAddress({ ...shippingAddress, shipCity: e.target.value })}
                    type="text"
                    value={shippingAddress?.shipCity || ""}
                    placeholder="Enter city"
                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#003b5c]"
                  />

                </div>


                {/* STATE */}
                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    State
                  </label>

                  <input
                    onChange={(e) => setShippingAddress({ ...shippingAddress, shipState: e.target.value })}
                    type="text"
                    value={shippingAddress?.shipState || ""}
                    placeholder="Enter state"
                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#003b5c]"
                  />

                </div>


                {/* PINCODE */}
                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Pincode
                  </label>

                  <input
                    onChange={(e) => setShippingAddress({ ...shippingAddress, shipPin: e.target.value })}
                    type="text"
                    value={shippingAddress?.shipPin || ""}
                    placeholder="302001"
                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#003b5c]"
                  />

                </div>


                {/* PHONE */}
                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>

                  <input
                    onChange={(e) => setShippingAddress({ ...shippingAddress, shipPhone: e.target.value })}
                    type="text"
                    value={shippingAddress?.shipPhone || ""}
                    placeholder="+91"
                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#003b5c]"
                  />

                </div>

              </div>

            </div>


            {/* ================================================= */}
            {/* PAYMENT METHOD */}
            {/* ================================================= */}

            <div className="rounded-lg border border-gray-200 bg-white p-6">

              <h2 className="mb-6 text-lg font-semibold text-[#003b5c]">
                Payment Method
              </h2>


              {/* COD */}
              <label className="mt-3 flex cursor-pointer items-center gap-4 rounded-md border border-gray-200 p-4 transition hover:border-[#003b5c]">

                <input
                  type="radio"
                  name="payment"
                  value="Cash On Delivery"
                  checked={paymentMethod === "Cash On Delivery"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="h-4 w-4 accent-[#003b5c]"
                />

                <div>
                  <p className="font-medium text-gray-800">
                    Cash on Delivery
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Pay when your order is delivered.
                  </p>
                </div>

              </label>


              {/* ONLINE PAYMENT */}
              <label className="mt-3 flex cursor-pointer items-center gap-4 rounded-md border border-gray-200 p-4 transition hover:border-[#003b5c]">

                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="h-4 w-4 accent-[#003b5c]"
                />

                <div>
                  <p className="font-medium text-gray-800">
                    Online Payment
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Pay securely using UPI, Card or Net Banking.
                  </p>
                </div>

              </label>

            </div>

          </div>


          {/* ================================================= */}
          {/* RIGHT SIDE - ORDER SUMMARY */}
          {/* ================================================= */}

          <div>

            <div className="sticky top-6 rounded-lg border border-gray-200 bg-white p-6">

              <h2 className="mb-6 text-lg font-semibold text-[#003b5c]">
                Order Summary
              </h2>


              {/* CART PRODUCTS */}
              <div className="space-y-5">

                {cartProduct?.map((item) => (

                  <div
                    key={item.id}
                    className="flex gap-4"
                  >

                    {/* IMAGE */}
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md bg-gray-50 p-2">

                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />

                    </div>


                    {/* DETAILS */}
                    <div className="min-w-0 flex-1">

                      <h3 className="line-clamp-2 text-sm font-medium text-gray-800">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Qty: {item.quantity}
                      </p>

                      <p className="mt-1 font-semibold text-gray-800">
                        ${item.price}
                      </p>

                    </div>

                  </div>

                ))}

              </div>


              {/* DIVIDER */}
              <div className="my-6 border-t border-gray-200" />


              {/* PRICE DETAILS */}
              <div className="space-y-3 text-sm">

                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Subtotal
                  </span>

                  <span className="font-medium text-gray-800">
                    ${checkOutSubTotal}
                  </span>
                </div>


                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Shipping
                  </span>

                  <span className="font-medium text-green-600">
                    Free
                  </span>
                </div>


                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Tax
                  </span>

                  <span className="font-medium text-gray-800">
                    ${Tax}
                  </span>
                </div>

              </div>


              {/* TOTAL */}
              <div className="my-6 border-t border-gray-200 pt-5">

                <div className="flex items-center justify-between">

                  <span className="text-base font-semibold text-gray-800">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-[#003b5c]">
                    ${(Number(checkOutSubTotal) + Number(Tax)).toFixed(2)}
                  </span>

                </div>

              </div>


              {/* PLACE ORDER */}
              <button
                onClick={() => {
                    orderData({
                      cartProduct,
                      checkOutSubTotal,
                      Tax,
                      Total: (Number(checkOutSubTotal) + Number(Tax)).toFixed(2),
                      paymentMethod,
                      userLogedInData: {
                        firstName: userLoginData.firstName,
                        lastName: userLoginData.lastName,
                        email: userLoginData.email,
                        phone: userLoginData.phone,
                      },
                      shippingAddress
                    });
                  navigate("/orders");
              }}

              className="w-full rounded-md bg-[#003b5c] px-5 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#002b43]"
              >
              Place Order
            </button>


            <p className="mt-4 text-center text-xs leading-5 text-gray-400">
              By placing your order, you agree to our terms and conditions.
            </p>

          </div>

        </div>

      </div>

    </div>

    </div >
  );
}