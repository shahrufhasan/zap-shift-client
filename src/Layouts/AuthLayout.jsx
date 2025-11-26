import React from "react";
import Logo from "../Components/Logo/Logo";
import { Outlet } from "react-router";
import AuthImg from "../assets/authImage.png";

const AuthLayout = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <Logo></Logo>
      <div
        className="flex flex-col-reverse md:flex-row gap-2 justify-center
       items-center h-screen p-16"
      >
        <div className="flex-1">
          <Outlet></Outlet>
        </div>
        <div className="flex-1">
          <img src={AuthImg} alt="" />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
