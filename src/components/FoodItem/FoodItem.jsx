import React, { useContext } from "react";
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {
  const {cartItems, addToCart, removeFromCart} = useContext(StoreContext);

  return (
    <div className="w-full max-w-sm bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      {/* Image */}
      <div className="w-full h-40 overflow-hidden relative">
        <img
          src={image}
          alt="image"
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />

        {!cartItems[id] ? (
          <img
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="add"
            className="absolute bottom-3 right-3 w-9 h-9  rounded-full cursor-pointer shadow-lg z-50"
          />
        ) : (
          <div className="absolute bottom-3 right-3 flex items-center gap-3 bg-white px-3 py-1 rounded-full shadow-lg z-50">
            <img
              onClick={() => removeFromCart(id)}
              src={assets.remove_icon_red}
              alt="remove"
              className="w-6 cursor-pointer"
            />
            <p className="font-semibold text-gray-800">{cartItems[id]}</p>
            <img
              onClick={() => addToCart(id)}
              src={assets.add_icon_green}
              alt="add"
              className="w-6 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="py-4 px-3">
        <div className="flex items-center justify-between">
          <p className="text-[16px] font-semibold text-gray-800 truncate">
            {name}
          </p>
          <img
            src={assets.rating_starts}
            alt="rating"
            className="w-15 h-auto"
          />
        </div>

        <p className="text-sm text-[#676767] mt-2 line-clamp-2">
          {description}
        </p>

        <p className="mt-2 text-lg font-semibold text-orange-500">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
