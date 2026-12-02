import { useContext } from "react";
import { userContext } from "../context/UserContext";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {

  const { userLoginData } = useContext(userContext);

  if(!userLoginData) {
    return <Navigate to="/login" replace />;  
  }

  return (
      <Outlet />
  )
}
