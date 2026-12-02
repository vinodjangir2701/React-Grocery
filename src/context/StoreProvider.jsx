import { useState } from "react";
import { storeContext } from "./StoreContext";

export default function StoreProvider({children}) {
  const[cartProduct, setProductCart] = useState([]);

  function addToCart(payload){
    cartProduct.find((item) => item.id === payload.id) ?
    setProductCart(prevCart => prevCart.map((item) => item.id === payload.id ? {...item, quantity: item.quantity + 1} : item)) :
    setProductCart(prevCart => [...prevCart, payload]);
  }

  function removeFromCart(payload) {
    const updatedCart = cartProduct.filter(
      (item) => item.id !== payload.id
    )
    setProductCart(updatedCart);
  }

  

  function incrementCart(payload) {
    setProductCart(prevCart => prevCart.map((item) => item.id === payload.id ? {...item, quantity: item.quantity + 1} : item));
  }

  function decrementCart(payload) {
    if(payload.quantity === 1) return removeFromCart(payload);
    setProductCart(prevCart => prevCart.map((item) => item.id === payload.id ? {...item, quantity: item.quantity - 1} : item));
  }

   

  return (
    <storeContext.Provider value={{ addToCart, cartProduct, decrementCart, incrementCart, removeFromCart }}>
      {children}
    </storeContext.Provider>
  )
}