import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import LoginSign from "./pages/LoginSign";
import ProtectedRoute from "./components/ProtectedRoute";
import CheckOut from "./pages/CheckOut";
import MyProfile from "./pages/MyProfile";
import Order from "./pages/Order";
import Wishlist from "./pages/Wishlist";
import Address from "./pages/Address";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>

          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/shop/:slug?" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<LoginSign />} />
          

          {/* PROTECTED ROUTES */}
          <Route element={<ProtectedRoute />}>
            <Route path="/checkout" element={<CheckOut />} />
            <Route path="/profile" element={<MyProfile />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/orders" element={<Order />} />
            <Route path="/address" element={<Address />} />
          </Route>
          
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
