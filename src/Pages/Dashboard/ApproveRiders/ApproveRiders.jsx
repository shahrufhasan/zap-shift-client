import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { FiUserCheck } from "react-icons/fi";
import { IoPersonRemoveOutline } from "react-icons/io5";
import { FaRegTrashAlt } from "react-icons/fa";
import { IoMdInformationCircleOutline } from "react-icons/io";
import Swal from "sweetalert2";

const ApproveRiders = () => {
  const axiosSecure = useAxiosSecure();
  const [selectedRider, setSelectedRider] = useState(null);

  const { data: riders = [], refetch } = useQuery({
    queryKey: ["riders", "pending"],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders");
      return res.data;
    },
  });

  const updateRiderStatus = (rider, status) => {
    const updatedInfo = { status, email: rider.email };
    axiosSecure.patch(`/riders/${rider._id}`, updatedInfo).then((res) => {
      if (res.data.modifiedCount) {
        refetch();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `Rider has been ${status}`,
          showConfirmButton: false,
          timer: 1500,
        });
      }
    });
  };

  const handleApprovale = (rider) => updateRiderStatus(rider, "approved");
  const hanldeRejection = (rider) => updateRiderStatus(rider, "rejected");

  const handleDelete = (rider) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Delete rider: ${rider.name}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e3342f",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/riders/${rider._id}`).then((res) => {
          if (res.data.deletedCount) {
            refetch();
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Rider deleted successfully",
              showConfirmButton: false,
              timer: 1500,
            });
          }
        });
      }
    });
  };

  const handleViewInfo = (rider) => {
    setSelectedRider(rider);
    document.getElementById("rider_info_modal").showModal();
  };

  return (
    <div>
      <h2 className="font-semibold px-6 py-2">Riders Pending Approval :</h2>
      <p className="px-6">{riders.length}</p>

      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Email</th>
              <th>District</th>
              <th>Application Status</th>
              <th>Work Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {riders.map((rider, index) => (
              <tr key={rider._id}>
                <th>{index + 1}</th>
                <td>{rider.name}</td>
                <td>{rider.email}</td>
                <td>{rider.district}</td>
                <td>
                  <p
                    className={`${
                      rider.status === "approved"
                        ? "badge badge-soft badge-success"
                        : "badge badge-error badge-soft"
                    }`}
                  >
                    {rider.status}
                  </p>
                </td>
                <td>{rider.workStatus}</td>
                <td>
                  <div className="flex gap-2">
                    {/* Rider Info */}
                    <div className="tooltip" data-tip="Rider Info">
                      <button
                        onClick={() => handleViewInfo(rider)}
                        className="btn btn-square btn-outline btn-info"
                      >
                        <IoMdInformationCircleOutline />
                      </button>
                    </div>

                    {/* Approve */}
                    <div className="tooltip" data-tip="Approve Rider">
                      <button
                        onClick={() => handleApprovale(rider)}
                        className="btn btn-square btn-outline btn-success"
                      >
                        <FiUserCheck />
                      </button>
                    </div>

                    {/* Reject */}
                    <div className="tooltip" data-tip="Reject Rider">
                      <button
                        onClick={() => hanldeRejection(rider)}
                        className="btn btn-square btn-outline btn-warning"
                      >
                        <IoPersonRemoveOutline />
                      </button>
                    </div>

                    {/* Delete */}
                    <div className="tooltip" data-tip="Delete Rider">
                      <button
                        onClick={() => handleDelete(rider)}
                        className="btn btn-square btn-outline btn-error"
                      >
                        <FaRegTrashAlt />
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Rider Info Modal */}
      <dialog id="rider_info_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-2">Rider Details</h3>
          {selectedRider && (
            <div className="space-y-2">
              <p>
                <strong>Name:</strong> {selectedRider.name}
              </p>
              <p>
                <strong>Email:</strong> {selectedRider.email}
              </p>
              <p>
                <strong>District:</strong> {selectedRider.district}
              </p>
              <p>
                <strong>Status:</strong> {selectedRider.status}
              </p>
              <p>
                <strong>Phone:</strong> {selectedRider.phone || "N/A"}
              </p>
            </div>
          )}
          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ApproveRiders;
