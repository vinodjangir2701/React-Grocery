import { wishlistContext } from "./WishlistContext";
import { useState } from "react";

export default function WishListProvider({children}) {
  const[wishcartProduct, setWishcartProduct] = useState([]);

  function addToWishlist(payload){
     setWishcartProduct([...wishcartProduct, payload]);
  }

  function removeFromWishlist(payload) {
    const updatedWishlist = wishcartProduct.filter(
      (item) => item.id !== payload.id
    )
    setWishcartProduct(updatedWishlist);
  }

  return (
    <wishlistContext.Provider value={{ addToWishlist,removeFromWishlist, wishcartProduct }}>
      {children}
    </wishlistContext.Provider>
  )
}