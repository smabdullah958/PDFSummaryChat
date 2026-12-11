"use client";
import LogOutThunck from "@/Libraries/ReduxToolkit/AsyncThunck/LogOutThunck";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CheckLogIn from "@/Libraries/ReduxToolkit/AsyncThunck/CheckLoginThunck";
// set role is nul and
import { useRouter } from "next/navigation";
import { resetLogOut } from "@/Libraries/ReduxToolkit/Slices/LogOutSlice";
import ButtonLoader from "@/Components/ButtonLoader";
const LogOut = () => {
  let router = useRouter();
  let dispatch = useDispatch();
  //IsLogIn is a state in a CheckLogInSlice whichs is used to check the user is login or not if a checklogin is true than it will show logout button while hide the login button and if a checklogin is false than it will shwo the login button while hide the logout button bro
  let { IsLogIn } = useSelector((state) => state.CheckLogInSlice);
  let { Loading, success } = useSelector((state) => state.LogOutSlice);
  let HandleButton = () => {
    setTimeout(() => {
      dispatch(LogOutThunck());
    }, 50);
  };

  useEffect(() => {
    if (success) {
      dispatch(resetLogOut());
      router.replace("/");
      dispatch(CheckLogIn()); // refetch role after login
    }
  }, [success, dispatch, router]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div>
      {IsLogIn && (
        <button
          onClick={HandleButton}
          disabled={Loading}
          className="soft-button px-4 py-2 text-sm font-semibold disabled:opacity-50"
        >
          {Loading ? <ButtonLoader /> : "Log Out"}
        </button>
      )}
    </div>
  );
};

export default LogOut;
