import React from "react";
import love from "../assets/page-not-found-error-404-template-vector-14121951.jpg";

const Error = () => {
  return (
    <div>
      <div className="flex justify-center">
        <img src={love} alt="lov" className="mx-auto w-200 mt-50" />
      </div>
      <h1 className="font-bold">PAGE NOT FOUND</h1>
      <button className="border border-black bg-blue-200 px-5 py-5">
        Go Home
      </button>
    </div>
  );
};

export default Error;
