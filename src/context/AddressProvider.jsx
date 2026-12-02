import { useState } from "react";
import { addressContext } from "./AddressContext";
export default function AddressProvider({ children }) {
  const [address, setAddress] = useState([]);

  function addressStore(payload) {
    const updatedAddress = address.filter(
      (item) => item.phone !== payload.phone
    )
    setAddress([...updatedAddress, payload]);
  }


  return (
    <addressContext.Provider value={{ addressStore, address }}>
      {children}
    </addressContext.Provider>
  )
}