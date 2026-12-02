import {  useEffect, useState } from "react";
import { userContext } from "./UserContext";
import axios from "axios";

export default function UserProvider({children}) {
  const[userLoginData, setuserLoginData] = useState();

  function userLogin(payload){
     setuserLoginData(payload);
  }

  // Find Current User base on token                    // 2. Authorization
  useEffect(() => {
      async function getCurrentUser() {
  
        if (!localStorage.getItem("accessToken")) {
          return;
        }
  
        try {
          const response = await axios.get("https://dummyjson.com/auth/me", {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          });
          const data = response.data;
          userLogin(data);
        } catch (err) {
          console.log(err);
        }
      }
      getCurrentUser();
  }, [])

  return (
    <userContext.Provider value={{ userLogin, userLoginData }}>
      {children}
    </userContext.Provider>
  )
}