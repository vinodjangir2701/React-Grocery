import axios from "axios";
import { useContext } from "react";
import { userContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

export default function LoginSign() {

  const navigate = useNavigate();
  const { userLogin } = useContext(userContext);
   
  /// On submit butn                                     // 1. Authentication
  async function handleLogin(e) {

    e.preventDefault();
    let username = e.target[0].value;
    let password = e.target[1].value;

    try {
      const response = await axios.post("https://dummyjson.com/auth/login", {
        username: username,
        password: password,
      });

      const data = response.data;
      const token = data.accessToken;
      userLogin(data);

      localStorage.setItem("accessToken", token);
      navigate("/")

    } catch (err) {
      console.log(err);
    }

  }

  

  return (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-[600px] pt-[48px] px-5 text-center">

        {/* Heading */}
        <h1 className="text-[56px] leading-none font-extrabold tracking-[2px] text-[#003b5c]">
          LOGIN
        </h1>

        {/* Create Account */}
        <p className="mt-[28px] text-[22px] text-[#003b5c]">
          New to this site?{" "}
          <a
            href="/register"
            className="underline underline-offset-2 hover:no-underline"
          >
            Create account
          </a>
        </p>

        {/* Form */}
        <form className="mt-[24px]"
          onSubmit={
            handleLogin

          }>

          {/* Email */}
          <input
            type="text"
            placeholder="user-emilys"
            className="
              w-full
              h-[76px]
              rounded-full
              border
              border-[#cbd5dc]
              px-[38px]
              text-[20px]
              text-[#003b5c]
              outline-none
              placeholder:text-[#cbd2d8]
              focus:border-[#003b5c]
            "
            
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password-emilyspass"
            className="
              w-full
              h-[76px]
              mt-[25px]
              rounded-full
              border
              border-[#cbd5dc]
              px-[38px]
              text-[20px]
              text-[#003b5c]
              outline-none
              placeholder:text-[#cbd2d8]
              focus:border-[#003b5c]
            "
          />

          {/* Login Button */}
          <button
            type="submit"
            className="
              mt-[25px]
              w-[250px]
              h-[73px]
              rounded-full
              bg-[#e95732]
              text-white
              text-[20px]
              font-bold
              tracking-[1px]
              hover:bg-[#d94d2b]
              transition-colors
            "
          >
            LOG IN
          </button>

        </form>

        {/* Forgot Password */}
        <a
          href="/forgot-password"
          className="
            block
            mt-[34px]
            text-[21px]
            text-[#003b5c]
            underline
            underline-offset-2
          "
        >
          Forgot your password?
        </a>

        {/* Return to Store */}
        <a
          href="/"
          className="
            block
            mt-[30px]
            text-[21px]
            text-[#003b5c]
            underline
            underline-offset-2
          "
        >
          Return to Store
        </a>

      </div>
    </div>
  );
}
