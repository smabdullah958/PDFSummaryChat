"use client";

import Loader from "@/Components/ButtonLoader";

import {
  HideLogIn,
  resetLoginState,
} from "@/Libraries/ReduxToolkit/Slices/LogInSlice";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import LogInThunck from "@/Libraries/ReduxToolkit/AsyncThunck/LogInThunck";
import { useRouter } from "next/navigation";
const LoginForm = () => {
  let route = useRouter();
  //LogInSlice is come from a store bro
  let { Loading, errorMessage, success, Role } = useSelector(
    (state) => state.LogInSlice,
  );
  let dispatch = useDispatch();
  let [Form, SetForm] = useState({
    Email: "",
    Password: "",
  });

  let HandleFields = (e) => {
    SetForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  let CloseForm = () => {
    setTimeout(() => {
      dispatch(HideLogIn());
    }, 500);
  };

  let HandleButton = () => {
    dispatch(LogInThunck(Form));
  };

  useEffect(() => {
    if (success) {
      dispatch(resetLoginState());
      if (Role === "Admin" || Role === "User") {
        route.push("/UserDashboard");
      }
      dispatch(HideLogIn());
    }
  }, [success, dispatch]);

  return (
    <div>
      {/* Card Container */}
      <div className="surface-card w-[90vw] max-w-[390px] p-6 sm:p-8">
        <p className="eyebrow mb-2 text-center">Welcome back</p>
        <h2 className="mb-6 text-center text-2xl font-semibold tracking-tight text-[#202522]">
          Login
        </h2>

        <span className="my-3 text-red-300">{errorMessage}</span>

        {/* Email Input */}
        <label className="field-label" htmlFor="login-email">Email address</label><input
          type="email"
          id="login-email"
          placeholder="test@gmail.com"
          onChange={HandleFields}
          name="Email"
          value={Form.Email}
          className="field-control mb-5"
          required
        />
        {/* Password Input */}
        <label className="field-label" htmlFor="login-password">Password</label><input
          type="password"
          id="login-password"
          placeholder="******"
          onChange={HandleFields}
          name="Password"
          value={Form.Password}
          className="field-control mb-5"
          required
        />

        {/* Button */}
        <button
          disabled={Loading}
          onClick={HandleButton}
          className={`primary-button min-h-12 w-full ${Loading ? "opacity-40" : ""}`}
        >
          {Loading ? <Loader /> : "Login"}
        </button>

        {/* Extra Links */}
        <div className="mt-4 text-center text-sm text-gray-500">
          <p>
            Don’t have an account?{" "}
            <Link
              href="/SignUpForm"
              onClick={CloseForm}
              className="text-blue-600 hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
