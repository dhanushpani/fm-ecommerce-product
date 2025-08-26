import React from "react";
import classNames from "classnames";
const RightSide = ({ cart, setCart, addtoCart, setAddtoCart }) => {
  return (
    <div className="px-[10%] md:flex-col items-center justify-center my-4">
      <div className="font-bold text-blue-500 lg:text-xl text-sm">
        Sneaker Company
      </div>
      <div className="font-extrabold text-black lg:text-6xl text-4xl">
        Fall limited Edition <br />
        Sneakers
      </div>
      <p className="font-medium text-blue-500 lg:text-xl text-sm py-6 ">
        These low-profile sneakers are your perfect casual wear companion.
        Featuring a durable rubber outer sole, they’ll withstand everything the
        weather can offer.
      </p>
      <div className="flex gap-4 items-center">
        <p className="text-black font-extrabold text-3xl">$125.50</p>
        <p className="text-md px-2 bg-black text-white font-bold rounded-lg">
          50%
        </p>
      </div>
      <div className="font-bold text-blue-500 text-xl py-2 line-through">
        $250
      </div>

      <div className="gap-4 py-4 lg:flex lg:justify-center">
        <div className="flex bg-blue-100 h-[60px] items-center rounded-lg justify-between lg:w-[50%]">
          <img
            src="/images/icon-minus.svg"
            className="px-4 cursor-pointer"
            onClick={() => {
              cart < 1 ? setCart(0) : setCart(cart - 1);
            }}
          />
          <p className="text-md font-bold text-black lg:px-6 px-2">{cart}</p>
          <img
            src="/images/icon-plus.svg"
            className="px-4 cursor-pointer"
            onClick={() => setCart(cart + 1)}
          />
        </div>
        {cart < 1 ? (
          <div className="flex gap-4 bg-pale_orange px-4 lg:py-3 py-3 lg:w-[200px]  my-6 lg:my-0 w-[100%] items-center rounded-lg cursor-pointer justify-center">
            <img
              src="/images/icon-cart.svg"
              alt="icon"
              className="object-contain"
            />
            <div className={classNames("lg:text-lg font-semibold text-md")}>
              Add to Cart
            </div>
          </div>
        ) : (
          <div className="flex gap-4 bg-orange px-4 lg:py-3 py-3 lg:w-[200px] my-6 lg:my-0 w-[100%] items-center rounded-lg cursor-pointer justify-center ">
            <img
              src="/images/icon-cart.svg"
              alt="icon"
              className="object-contain"
            />
            <div className={classNames("lg:text-lg font-semibold text-md")}>
              Add to Cart
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RightSide;
