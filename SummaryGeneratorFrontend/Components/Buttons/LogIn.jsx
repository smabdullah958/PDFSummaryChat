"use client";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import LoginForm from "@/Components/Form/LoginForm";

import { useDispatch, useSelector } from "react-redux";
import {
  DisplayLogin,
  HideLogIn,
} from "@/Libraries/ReduxToolkit/Slices/LogInSlice";
const LogIn = () => {
  let dispatch = useDispatch();
  //LogInSlice is come from a store bro and showLogIn is come from a LogInSlice and also ShowLogIn is a state
  let { ShowLogIn } = useSelector((state) => state.LogInSlice);
  //checklogin is a state in a loginslice whichs is used to check the user is login or not if a checklogin is true than it will show logout button while hide the login button and if a checklogin is false than it will shwo the login button while hide the logout button bro
  let { IsLogIn } = useSelector((state) => state.CheckLogInSlice);

  // 🚀 Prevent hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  let handlebutton = () => {
    dispatch(DisplayLogin()); //this will display the form bro
  };

  return (
    <div>
      {!IsLogIn && (
        <button
          onClick={handlebutton}
          disabled={IsLogIn}
          className="soft-button px-4 py-2 text-sm font-semibold"
        >
          Log in
        </button>
      )}

      {ShowLogIn && createPortal(
        <div className="fixed inset-0 z-[1000] flex min-h-screen items-center justify-center overflow-y-auto bg-[#17221c]/45 px-4 py-6 backdrop-blur-sm">
          <div className="relative">
            <LoginForm />

            {/* Close Button */}
            <button
              onClick={() => dispatch(HideLogIn())}
              aria-label="Close login"
              className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#e6e9e4] bg-white text-[#5c665f] shadow-sm transition hover:bg-[#f4f6f3]"
            >
              ✕
            </button>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
};

export default LogIn;
