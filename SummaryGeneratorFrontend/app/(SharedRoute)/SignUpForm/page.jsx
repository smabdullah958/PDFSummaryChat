"use client";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import PostFormThunck from "@/Libraries/ReduxToolkit/AsyncThunck/SignUpThunck";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Loader from "@/Components/ButtonLoader";
import { resetSignUpState } from "@/Libraries/ReduxToolkit/Slices/SignUpSlice";

const schema = yup.object({
  Name: yup.string().required("Full Name is required"),
  Email: yup.string().email("Invalid email").required("Email is required"),
  Password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function SignUpPage() {
  let dispatch = useDispatch();
  let router = useRouter();

  //SignUpSlice is come foram a store bro
  let { Loading, success, Errormessage } = useSelector(
    (state) => state.SignUpSlice,
  );
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  //UserData is pass to a thunck
  let SubmitForm = (UserData) => {
    console.log(UserData);
    dispatch(PostFormThunck(UserData));
  };

  useEffect(() => {
    if (success) {
      setTimeout(() => {
        dispatch(resetSignUpState());
        router.push("/UserDashboard");
      }, 500);
    }
  }, [success, router, dispatch]);

  return (
    <main className="app-shell flex min-h-[calc(100vh-72px)] items-center justify-center px-5 py-12">
      <div className="surface-card w-full max-w-md p-6 sm:p-9">
        <p className="eyebrow mb-3 text-center">Get started</p>
        <h2 className="mb-2 text-center text-2xl font-semibold tracking-tight text-[#202522]">
          Create an Account
        </h2>
        <p className="mb-7 text-center text-sm text-[#7a847d]">Create your workspace and make more of every document.</p>

        <div className="space-y-5">
          <span className="text-red-300 ">{Errormessage}</span>
          {/* Full Name */}
          <div>
            <label className="field-label">
              Full Name
            </label>
            <input
              {...register("Name")}
              type="text"
              placeholder="John Doe"
              className="field-control"
            />
            <p className="text-red-500 text-sm mt-1">{errors.Name?.message}</p>
          </div>

          {/* Email */}
          <div>
            <label className="field-label">
              Email Address
            </label>
            <input
              type="email"
              {...register("Email")}
              placeholder="you@example.com"
              className="field-control"
            />
            <p className="text-red-500 text-sm mt-1">{errors.Email?.message}</p>
          </div>

          {/* Password */}
          <div>
            <label className="field-label">
              Password
            </label>
            <input
              type="password"
              {...register("Password")}
              placeholder="••••••••"
              className="field-control"
            />
            <p className="text-red-500 text-sm mt-1">
              {errors.Password?.message}
            </p>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit(SubmitForm)}
            className={`primary-button mt-2 min-h-12 w-full ${Loading ? "opacity-50" : ""}`}
          >
            {Loading ? <Loader /> : "Sign Up"}
          </button>
        </div>
      </div>
    </main>
  );
}
