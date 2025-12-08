import React from "react";
import { Link } from "react-router";
import Lottie from "lottie-react";
import { FaLock } from "react-icons/fa";
import forbiddenAnimation from "../../assets/animation/error.json"; // your local JSON

const Forbidden = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-6">
      <div className="max-w-3xl w-full bg-base-100 rounded-2xl shadow-xl p-8 flex flex-col md:flex-row gap-6 items-center">
        {/* Animation */}
        <div className="w-full md:w-1/2 flex items-center justify-center">
          <div className="w-64 h-64 md:w-80 md:h-80">
            <Lottie
              animationData={forbiddenAnimation}
              loop={true}
              autoplay={true}
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <div className="inline-flex items-center gap-3 mb-4">
            <FaLock className="text-4xl text-error" />
            <h1 className="text-3xl md:text-4xl font-bold">403 — Forbidden</h1>
          </div>

          <p className="text-base-content/70 mb-6">
            You don’t have permission to access this page. If you think this is
            a mistake, please contact an administrator.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <Link to="/" className="btn btn-success btn-outline">
              Go Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="btn btn-ghost"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forbidden;
