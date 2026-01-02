import React from "react";
import { assets } from "../../assets/frontend_assets/assets";

const AppDownload = () => {
  return (
    <div
      id="app-download"
      className="max-w-7xl flex flex-col justify-center items-center mt-16"
    >
      <p className="text-xl font-semibold flex flex-col justify-center text-gray-800  ">
         <span>For Better Experience Download</span>
      </p>
      <p className="text-xl font-semibold flex flex-col justify-center text-gray-800  mb-6">
        <span className="text-orange-500">Tomato App</span>
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <img
          src={assets.play_store}
          alt="Google Play"
          className=" w-40 cursor-pointer hover:scale-105 transition-transform duration-100"
        />
        <img
          src={assets.app_store}
          alt="App Store"
          className=" w-40 cursor-pointer hover:scale-105 transition-transform duration-100"
        />
      </div>
    </div>
  );
};

export default AppDownload;

