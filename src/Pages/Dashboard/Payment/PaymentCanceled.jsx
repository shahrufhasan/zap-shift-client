import React from "react";
import { Link } from "react-router";

const PaymentCanceled = () => {
  return (
    <div className="flex justify-center flex-col gap-10 items-center h-screen">
      <h2 className="text-5xl font-bold text-primary">
        Payment Canceled, Please try again
      </h2>
      <Link
        className="btn btn-xl btn-primary text-gray-500"
        to="/dashboard/my-parcels"
      >
        Try Again
      </Link>
    </div>
  );
};

export default PaymentCanceled;
