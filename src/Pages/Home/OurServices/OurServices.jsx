import React from "react";
import serviceIcon from "../../../assets/service.png";

const OurServices = () => {
  return (
    <div className="bg-secondary m-4 rounded-md py-16">
      <div className="text-center space-y-5">
        <h2 className="text-white font-bold text-3xl">Our Services</h2>
        <p className="text-white my-4">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages <br />
          to business shipments — we deliver on time, every time.
        </p>
      </div>
      <div className="p-4 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        <div className="card card-border bg-base-100 hover:bg-green-100 hover:scale-105 transition-all duration-300 h-72">
          <div className="card-body flex flex-col items-center justify-center text-center">
            <img src={serviceIcon} className="w-12 mb-3" alt="service icon" />
            <h2 className="card-title">Express & Standard Delivery</h2>
            <p className="text-gray-500">
              We deliver parcels within 24–72 hours in Dhaka, Chittagong,
              Sylhet, Khulna, and Rajshahi. Express delivery in Dhaka within 4–6
              hours from pick-up to drop-off.
            </p>
          </div>
        </div>

        <div className="card card-border bg-base-100 hover:bg-green-100 hover:scale-105 transition-all duration-300 h-72">
          <div className="card-body flex flex-col items-center justify-center text-center">
            <img src={serviceIcon} className="w-12 mb-3" alt="service icon" />
            <h2 className="card-title">Express & Standard Delivery</h2>
            <p className="text-gray-500">
              We deliver parcels within 24–72 hours in Dhaka, Chittagong,
              Sylhet, Khulna, and Rajshahi. Express delivery in Dhaka within 4–6
              hours from pick-up to drop-off.
            </p>
          </div>
        </div>

        <div className="card card-border bg-base-100 hover:bg-green-100 hover:scale-105 transition-all duration-300 h-72">
          <div className="card-body flex flex-col items-center justify-center text-center">
            <img src={serviceIcon} className="w-12 mb-3" alt="service icon" />
            <h2 className="card-title">Express & Standard Delivery</h2>
            <p className="text-gray-500">
              We deliver parcels within 24–72 hours in Dhaka, Chittagong,
              Sylhet, Khulna, and Rajshahi. Express delivery in Dhaka within 4–6
              hours from pick-up to drop-off.
            </p>
          </div>
        </div>

        <div className="card card-border bg-base-100 hover:bg-green-100 hover:scale-105 transition-all duration-300 h-72">
          <div className="card-body flex flex-col items-center justify-center text-center">
            <img src={serviceIcon} className="w-12 mb-3" alt="service icon" />
            <h2 className="card-title">Express & Standard Delivery</h2>
            <p className="text-gray-500">
              We deliver parcels within 24–72 hours in Dhaka, Chittagong,
              Sylhet, Khulna, and Rajshahi. Express delivery in Dhaka within 4–6
              hours from pick-up to drop-off.
            </p>
          </div>
        </div>

        <div className="card card-border bg-base-100 hover:bg-green-100 hover:scale-105 transition-all duration-300 h-72">
          <div className="card-body flex flex-col items-center justify-center text-center">
            <img src={serviceIcon} className="w-12 mb-3" alt="service icon" />
            <h2 className="card-title">Express & Standard Delivery</h2>
            <p className="text-gray-500">
              We deliver parcels within 24–72 hours in Dhaka, Chittagong,
              Sylhet, Khulna, and Rajshahi. Express delivery in Dhaka within 4–6
              hours from pick-up to drop-off.
            </p>
          </div>
        </div>

        <div className="card card-border bg-base-100 hover:bg-green-100 hover:scale-105 transition-all duration-300 h-72">
          <div className="card-body flex flex-col items-center justify-center text-center">
            <img src={serviceIcon} className="w-12 mb-3" alt="service icon" />
            <h2 className="card-title">Express & Standard Delivery</h2>
            <p className="text-gray-500">
              We deliver parcels within 24–72 hours in Dhaka, Chittagong,
              Sylhet, Khulna, and Rajshahi. Express delivery in Dhaka within 4–6
              hours from pick-up to drop-off.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServices;
