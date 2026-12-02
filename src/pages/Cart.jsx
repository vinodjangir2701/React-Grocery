import { useContext } from "react";
import { storeContext } from "../context/StoreContext";
import { Link } from "react-router-dom";

export default function Cart() {

  const { cartProduct, incrementCart, decrementCart, removeFromCart } = useContext(storeContext);

  return (
    <div className="min-h-screen bg-white-100 flex items-center justify-center p-4">

      <div className="w-full max-w-3xl bg-white p-6">
 
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Your Cart
        </h2>
 
        {
          cartProduct.map((cardItem) => (
            <div className="flex items-center gap-4 border-b pb-4 mb-4">
              <img
                src={cardItem.images[0]}
                alt="product"
                className="w-16 h-16 rounded-lg object-cover"
              />

              <div className="flex-1">
                <h3 className="font-medium">{cardItem.title}</h3>
                <p className="text-gray-500 text-sm">${cardItem.price}</p>

                <div className="flex items-center gap-2 mt-2">
                  <button
                  onClick={() => decrementCart(cardItem)}
                  className="w-7 h-7 bg-gray-200 rounded">-</button>
                  <span className="text-sm">{cardItem.quantity}</span>
                  <button
                   onClick={() => incrementCart(cardItem)}
                  className="w-7 h-7 bg-gray-200 rounded">+</button>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(cardItem)}
                className="text-red-500 text-sm">Remove</button>
            </div>
          ))
        }
 

        {/* Summary */}
        <div className="mt-6 space-y-3">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>${cartProduct.reduce((acc, item) => Math.round(acc + item.price) * item.quantity , 0)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Shipping</span>
            <span className="text-green-600"> Free </span>
          </div>

          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>${cartProduct.reduce((acc, item) => Math.round(acc + item.price) * item.quantity, 0)}</span>
          </div>
        </div>

        {/* CTA */}
        <Link to="/checkout">
        <button className="w-full mt-6 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition">
          Checkout
        </button>
        </Link>
      </div>
    </div>
  )
}
