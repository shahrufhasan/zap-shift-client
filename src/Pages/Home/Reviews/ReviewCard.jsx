import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  const { userName, review: testimonial, user_photoURL } = review;
  return (
    <div className="card w-full max-w-sm bg-base-100 shadow-xl p-6">
      <div className="flex items-start gap-2 text-primary mb-4">
        <FaQuoteLeft size={36} className="text-xl" />
      </div>
      <p className="text-base leading-relaxed mb-6">{testimonial}</p>
      <hr class="border-t-2 border-dotted border-primary py-4"></hr>
      <div className="flex items-center gap-3">
        <img src={user_photoURL} className="rounded-full w-20" alt="" />
        <div>
          <h3 className="font-semibold text-lg text-left">{userName}</h3>
          <p className="text-sm opacity-70">Senior Product Designer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
