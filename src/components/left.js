import React, { useState } from "react";

const LeftSide = ({
  image,
  IMAGES,
  selected,
  handleSelectImage,
  handleOpen,
}) => {
  return (
    <div className="lg:w-[50%]">
      <div className="lg:mt-[4vh]">
        <div className="flex flex-col items-center justify-center relative">
          <img
            src={image}
            alt="product1"
            className="lg:rounded-3xl h-[65vh] cursor-pointer object-contain w-[100%]"
            onClick={handleOpen}
          />
          <div className="flex justify-center gap-[5%] mt-10">
            {IMAGES.map((item, index) => (
              <img
                src={item}
                alt={item}
                className={
                  selected === item
                    ? "rounded-md w-[13%] cursor-pointer border-2 border-orange"
                    : "rounded-md w-[13%] cursor-pointer opacity-35"
                }
                onClick={() => handleSelectImage(item)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSide;
