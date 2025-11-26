import React from "react";

import { useForm } from "react-hook-form";
import useAuth from "../../../Hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import Swal from "sweetalert2";

const Login = () => {
  const { singInUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLogin = (data) => {
    singInUser(data.email, data.password)
      .then((result) => {
        console.log(result);
        navigate(location.state || "/");
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Succuessfully logged In",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div>
      <h1 className="text-3xl my-4 font-semibold text-center">
        Welcome Back to <span className="text-primary">Zap Shift</span>
      </h1>
      <form onSubmit={handleSubmit(handleLogin)}>
        <fieldset className="fieldset bg-base-200 rounded-md p-4">
          <label className="label">Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="input w-full"
            placeholder="Email"
          />
          {errors.email?.type === "required" && (
            <p className="text-red-500">Email is required</p>
          )}
          <label className="label">Password</label>
          <input
            type="password"
            className="input w-full"
            placeholder="Password"
            {...register("password", { minLength: true })}
          />
          {errors.password?.type === "minLength" && (
            <p className="text-red-500">
              Password must be 6 characters or logner
            </p>
          )}
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn btn-primary text-gray-600">Login</button>
          <SocialLogin></SocialLogin>
          <p className="py-2 text-center">
            {" "}
            New to Zap Shift?{" "}
            <Link
              state={location.state}
              className="underline text-blue-600"
              to="/register"
            >
              Register
            </Link>
          </p>
        </fieldset>
      </form>
    </div>
  );
};

export default Login;
