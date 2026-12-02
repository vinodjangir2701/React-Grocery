import { useState } from "react";
import { orderContext } from "./OrderContext";
export default function OrderProvider({ children }) {
  const [orderStore, setOrderStore] = useState();

  function orderData(payload) {
   setOrderStore({...orderStore, payload});
  }

  return (
    <orderContext.Provider value={{ orderData, orderStore}}>
      {children}
    </orderContext.Provider>
  )

}