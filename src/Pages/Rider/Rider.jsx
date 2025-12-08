import React from "react";
import { useForm, useWatch } from "react-hook-form";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";
import rider from "../../assets/agent-pending.png";

const Rider = () => {
  const {
    register,
    handleSubmit,
    control,
    // formState: { errors },
  } = useForm();

  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  //   const navigate = useNavigate();

  const serviceCenter = useLoaderData();
  const regionsDuplicate = serviceCenter.map((c) => c.region);

  const regions = [...new Set(regionsDuplicate)];
  const riderRegion = useWatch({ control, name: "region" });

  const districtByRegion = (region) => {
    const regionDistrct = serviceCenter.filter((c) => c.region === region);
    const district = regionDistrct.map((d) => d.district);
    return district;
  };

  const handleRiderApplication = (data) => {
    console.log(data);
    axiosSecure.post("/riders", data).then((res) => {
      if (res.data.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title:
            "Your application has been submitted, we will reach out to you in 14 days",
          showConfirmButton: false,
          timer: 3000,
        });
      }
    });
  };
  return (
    <div className="h-screen py-16 px-6">
      <div>
        <h2 className="text-5xl text-primary mb-6 font-bold">Be A Rider</h2>
        <p className="text-gray-500 mb-6">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. <br /> From personal packages to business shipments — we
          deliver on time, every time.
        </p>
      </div>
      <div className="grid grid-cols-12">
        <div className="col-span-7">
          <form onSubmit={handleSubmit(handleRiderApplication)} className="p-4">
            {/* tow columm */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* ------------------------sender---------------------------- */}
              <div className="space-y-2">
                <h4 className="text-3xl font-bold">Rider Details</h4>
                {/* Rider name */}
                <fieldset className="fieldset ">
                  <label className="label text-black text-lg">Rider Name</label>
                  <input
                    type="text"
                    {...register("name")}
                    defaultValue={user?.displayName}
                    className="input w-full"
                    placeholder="Sender Name"
                  />
                </fieldset>

                {/* Rider email */}
                <fieldset className="fieldset ">
                  <label className="label text-black text-lg">Email</label>
                  <input
                    type="email"
                    {...register("email")}
                    defaultValue={user?.email}
                    className="input w-full"
                    placeholder="Email"
                  />
                </fieldset>

                {/* sender region */}
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Rider Region</legend>
                  <select
                    {...register("region")}
                    defaultValue="Pick a Region"
                    className="select w-full"
                  >
                    <option disabled={true}>Select a Region</option>
                    {regions.map((r, i) => (
                      <option key={i} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </fieldset>
                {/* Rider district */}
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Rider Disctrict</legend>
                  <select
                    {...register("district")}
                    defaultValue="Pick a District"
                    className="select w-full"
                  >
                    <option disabled={true}>Select a District</option>
                    {districtByRegion(riderRegion).map((d, i) => (
                      <option key={i} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </fieldset>
              </div>

              {/* more info */}
              <div className="space-y-2">
                <h4 className="text-3xl font-bold">More Details</h4>
                {/* Rider address */}
                <fieldset className="fieldset ">
                  <label className="label text-black text-lg">
                    Your Address
                  </label>
                  <input
                    type="text"
                    {...register("address")}
                    className="input w-full"
                    placeholder="Sender Address"
                  />
                </fieldset>
                {/* Driving licence */}
                <fieldset className="fieldset ">
                  <label className="label text-black text-lg">
                    Driving Licence
                  </label>
                  <input
                    type="text"
                    {...register("licence")}
                    className="input w-full"
                    placeholder="Driving Licence"
                  />
                </fieldset>

                {/* Rider phone no */}
                <fieldset className="fieldset ">
                  <label className="label text-black text-lg">
                    Rider Phone No
                  </label>
                  <input
                    type="number"
                    {...register("phone")}
                    className="input w-full"
                    placeholder="Phone Number"
                  />
                </fieldset>

                {/* NID */}
                <fieldset className="fieldset ">
                  <label className="label text-black text-lg">NID</label>
                  <input
                    type="number"
                    {...register("nid")}
                    className="input w-full"
                    placeholder="NID"
                  />
                </fieldset>
              </div>
            </div>
            {/* Bike info */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">Bike Info</label>
              <input
                type="text"
                {...register("bike")}
                className="input w-full"
                placeholder="Bike Info"
              />
            </fieldset>
            <input
              type="submit"
              value="Apply As A Rider"
              className="btn btn-primary text-black mt-4"
            />
          </form>
        </div>
        <div className="col-span-5">
          <div className="flex justify-center">
            <img src={rider} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rider;
