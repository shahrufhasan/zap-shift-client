import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import useAuth from "../../Hooks/useAuth";

const SendParcel = () => {
  const {
    register,
    handleSubmit,
    control,
    // formState: { errors },
  } = useForm();

  const { user } = useAuth();

  const navigate = useNavigate();

  const axiosSecure = useAxiosSecure();

  const serviceCenter = useLoaderData();
  const regionsDuplicate = serviceCenter.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];
  const senderRegion = useWatch({ control, name: "senderRegion" });
  const receiverRegion = useWatch({ control, name: "receiverRegion" });

  const districtByRegion = (region) => {
    const regionDistrct = serviceCenter.filter((c) => c.region === region);
    const district = regionDistrct.map((d) => d.district);
    return district;
  };

  const handleSendParcel = (data) => {
    const isDocument = data.parcelType === "document";
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);
    console.log(isSameDistrict);

    let cost = 0;
    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;
        cost = minCharge + extraCharge;
      }
    }
    console.log("cost", cost);
    data.cost = cost;

    Swal.fire({
      title: "Agree with the cost?",
      text: `Total Charge will be ${cost}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#B7D65C",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm & Continue To Payment",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.post("/parcels", data).then((res) => {
          if (res.data.insertedId) {
            navigate("/dashboard/my-parcels");
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Parcel has created and redirecting to payment",
              showConfirmButton: false,
              timer: 3500,
            });
          }
        });
        // Swal.fire({
        //   title: "Sent!",
        //   text: "Your parcel will be sent on time",
        //   icon: "success",
        // });
      }
    });
  };
  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="py-16">
        <h2 className="text-5xl font-bold">Send A Parcel</h2>
        <div className="text-2xl font-bold">Enter your parcel details</div>
      </div>
      <form onSubmit={handleSubmit(handleSendParcel)} className="p-4">
        {/* document */}
        <div>
          <label className="label mr-4 text-black font-semibold">
            <input
              type="radio"
              {...register("parcelType")}
              value="document"
              className="radio text-primary"
              defaultChecked
            />
            Document
          </label>
          <label className="label text-black font-semibold">
            <input
              type="radio"
              {...register("parcelType")}
              value="non-document"
              className="radio text-primary"
            />
            Non-Document
          </label>
        </div>
        {/* parcel info: name and weight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-8">
          <fieldset className="fieldset ">
            <label className="label text-black text-lg">Parcel Name</label>
            <input
              type="text"
              {...register("parcelName")}
              className="input w-full"
              placeholder="Parcel Name"
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label text-black text-lg">Parcel Weight</label>
            <input
              type="number"
              {...register("parcelWeight")}
              className="input w-full"
              placeholder="Parcel Weight"
            />
          </fieldset>
        </div>
        {/* tow columm */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* ------------------------sender---------------------------- */}
          <div className="space-y-2">
            <h4 className="text-3xl font-bold">Sender Details</h4>
            {/* sender name */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">Sender Name</label>
              <input
                type="text"
                {...register("senderName")}
                defaultValue={user?.displayName}
                className="input w-full"
                placeholder="Sender Name"
              />
            </fieldset>

            {/* sender email */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">Sender Email</label>
              <input
                type="email"
                {...register("senderEmail")}
                defaultValue={user?.email}
                className="input w-full"
                placeholder="Sender Email"
              />
            </fieldset>

            {/* sender address */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">Sender Address</label>
              <input
                type="text"
                {...register("senderAddress")}
                className="input w-full"
                placeholder="Sender Address"
              />
            </fieldset>

            {/* sender phone no */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">
                Sender Phone No
              </label>
              <input
                type="number"
                {...register("senderPhone")}
                className="input w-full"
                placeholder="Sender Address"
              />
            </fieldset>

            {/* sender region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender Region</legend>
              <select
                {...register("senderRegion")}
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
            {/* sender district */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender Disctrict</legend>
              <select
                {...register("senderDistrict")}
                defaultValue="Pick a District"
                className="select w-full"
              >
                <option disabled={true}>Select a District</option>
                {districtByRegion(senderRegion).map((d, i) => (
                  <option key={i} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* pick up instruction */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">
                Pickup Instruction
              </label>
              <input
                type="text"
                {...register("senderPickupInstruction")}
                className="textarea w-full"
                placeholder="Pickup Instruction"
              />
            </fieldset>
          </div>
          {/* ------------------------Reviver---------------------------- */}
          {/* receiver info */}
          <div className="space-y-2">
            <h4 className="text-3xl font-bold">Receiver Details</h4>
            {/* Receiver name */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">Receiver Name</label>
              <input
                type="text"
                {...register("receiverName")}
                className="input w-full"
                placeholder="Receiver Name"
              />
            </fieldset>

            {/* Reviecer email */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">Receiver Email</label>
              <input
                type="email"
                {...register("receiverEmail")}
                className="input w-full"
                placeholder="Receiver Email"
              />
            </fieldset>

            {/* Receiver address */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">
                Receiver Address
              </label>
              <input
                type="text"
                {...register("receiverAddress")}
                className="input w-full"
                placeholder="Receiver Address"
              />
            </fieldset>

            {/* Receiver phone no */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">
                Receiver Phone No
              </label>
              <input
                type="number"
                {...register("receiverPhone")}
                className="input w-full"
                placeholder="Receiver Address"
              />
            </fieldset>

            {/* Receiver region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Receiver Region</legend>
              <select
                {...register("receiverRegion")}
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

            {/* Receiver district */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Receiver District</legend>
              <select
                {...register("receiverDistrict")}
                defaultValue="Pick a District"
                className="select w-full"
              >
                <option disabled={true}>Select a District</option>
                {districtByRegion(receiverRegion).map((d, i) => (
                  <option key={i} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* pick up instruction */}
            <fieldset className="fieldset ">
              <label className="label text-black text-lg">
                Pickup Instruction
              </label>
              <input
                type="text"
                {...register("receiverPickupInstruction")}
                className="textarea w-full"
                placeholder="Pickup Instruction"
              />
            </fieldset>
          </div>
        </div>
        <input
          type="submit"
          value="send parcel"
          className="btn btn-primary text-black mt-4"
        />
      </form>
    </div>
  );
};

export default SendParcel;
