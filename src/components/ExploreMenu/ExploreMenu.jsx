import React from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/frontend_assets/assets";
const ExploreMenu = ({category, setCategory}) => {

  return (
    <div id="explore-menu" className="w-full px-4 md:px-10 py-12 bg-white">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
        Explore Our Menu
      </h1>

      <p className="max-w-3xl mx-auto mt-4 text-center text-gray-600 text-sm md:text-base">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam aliquid
        fugit nobis. Enim aliquid qui similique aliquam dignissimos laudantium
        molestias!
      </p>

      {/* Horizontal Scroll Menu */}
      <div className="mt-10 py-3 flex gap-6 overflow-x-auto scrollbar-hide px-1">
        {menu_list.map((item, idx) => (
          <div
            key={idx}
            onClick={()=> setCategory(prev=>prev===item.menu_name?"All":item.menu_name)}
            className="min-w-[120px] flex-shrink-0 flex flex-col items-center p-4 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group bg-white"
          >
            <img
              src={item.menu_image}
              alt={item.menu_name}
              className={`${category===item.menu_name?"active":""} w-24 h-24 object-cover rounded-full group-hover:scale-110 transition-transform duration-300`}
            />
            <p className="mt-3 text-sm font-medium text-[#747474] group-hover:text-orange-500">
              {item.menu_name}
            </p>
          </div>
        ))}
      </div>
      <hr className="mt-2.5 h-0.5 bg-[#e2e2e2] border-0 "/>
    </div>
  );
};

export default ExploreMenu;
